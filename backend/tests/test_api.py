import json
from unittest.mock import Mock, patch

from fastapi.testclient import TestClient

import main


client = TestClient(main.app)


def setup_function():
    main.sessions.clear()


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy", "application": "ProfileX"}


def test_candidate_loading():
    profile = main.load_candidate()
    assert profile.name == "Rushil Patel"
    assert profile.projects


def test_empty_question_rejected():
    response = client.post(
        "/chat",
        json={"session_id": "test", "question": "   "},
    )
    assert response.status_code == 422


def test_normal_chat_and_memory():
    with patch("main.ask_groq", side_effect=["First answer", "Second answer"]):
        first = client.post(
            "/chat",
            json={"session_id": "test", "question": "Hello"},
        )
        second = client.post(
            "/chat",
            json={"session_id": "test", "question": "Follow up"},
        )

    assert first.json()["answer"] == "First answer"
    assert second.json()["answer"] == "Second answer"
    assert len(main.sessions["test"]) == 4


def test_normal_chat_keeps_default_completion_budget():
    response = Mock()
    response.choices = [Mock()]
    response.choices[0].message.content = "Answer"
    groq_client = Mock()
    groq_client.chat.completions.create.return_value = response

    with patch("main._get_groq_client", return_value=groq_client):
        answer = main.ask_groq(
            [{"role": "user", "content": "Hello"}]
        )

    request = groq_client.chat.completions.create.call_args.kwargs
    assert answer == "Answer"
    assert request["max_completion_tokens"] == 500
    assert "reasoning_effort" not in request


def test_sessions_are_separate():
    with patch("main.ask_groq", return_value="Answer"):
        client.post("/chat", json={"session_id": "one", "question": "A"})
        client.post("/chat", json={"session_id": "two", "question": "B"})

    assert len(main.sessions["one"]) == 2
    assert len(main.sessions["two"]) == 2


def test_clear_session_only_removes_requested_session():
    with patch("main.ask_groq", return_value="Answer"):
        client.post("/chat", json={"session_id": "one", "question": "A"})
        client.post("/chat", json={"session_id": "two", "question": "B"})

    response = client.delete("/chat/one")
    assert response.status_code == 200
    assert "one" not in main.sessions
    assert "two" in main.sessions


def test_streaming():
    def chunks(messages):
        yield "Hello "
        yield "world"

    with patch("main.stream_groq", side_effect=chunks):
        response = client.post(
            "/chat/stream",
            json={"session_id": "stream", "question": "Hello"},
        )

    assert response.status_code == 200
    assert '"content": "Hello "' in response.text
    assert "data: [DONE]" in response.text
    assert len(main.sessions["stream"]) == 2


def test_match_valid_response():
    result = {
        "suitability_score": 72,
        "matching_skills": ["Python"],
        "candidate_strengths": ["Machine learning"],
        "unverified_requirements": ["Production deployment"],
        "missing_evidence": ["Docker"],
        "relevant_projects": ["Factory Guardian"],
        "interview_recommendation": "maybe",
        "explanation": "Evidence-based assessment.",
    }
    with patch("main.ask_groq", return_value=json.dumps(result)) as mocked:
        response = client.post(
            "/match",
            json={"job_description": "Python machine learning role"},
        )

    assert response.status_code == 200
    assert response.json()["suitability_score"] == 72
    response_format = mocked.call_args.kwargs["response_format"]
    assert response_format["type"] == "json_schema"
    assert response_format["json_schema"]["name"] == "match_analysis"
    assert response_format["json_schema"]["strict"] is True
    assert mocked.call_args.kwargs["max_completion_tokens"] == 4096
    assert mocked.call_args.kwargs["reasoning_effort"] == "low"
    schema = response_format["json_schema"]["schema"]
    assert set(schema["properties"]) == set(schema["required"])
    assert schema["additionalProperties"] is False


def test_match_missing_required_field():
    result = {
        "suitability_score": 72,
        "matching_skills": ["Python"],
        "candidate_strengths": ["Machine learning"],
        "unverified_requirements": [],
        "missing_evidence": [],
        "relevant_projects": [],
        "interview_recommendation": "maybe",
    }
    with patch("main.ask_groq", return_value=json.dumps(result)):
        response = client.post(
            "/match",
            json={"job_description": "Python role"},
        )

    assert response.status_code == 502
    assert response.json()["detail"] == (
        "The AI service returned an invalid match analysis."
    )


def test_match_invalid_enum_value():
    result = {
        "suitability_score": 72,
        "matching_skills": ["Python"],
        "candidate_strengths": ["Machine learning"],
        "unverified_requirements": [],
        "missing_evidence": [],
        "relevant_projects": [],
        "interview_recommendation": "unlikely",
        "explanation": "Evidence-based assessment.",
    }
    with patch("main.ask_groq", return_value=json.dumps(result)):
        response = client.post(
            "/match",
            json={"job_description": "Python role"},
        )

    assert response.status_code == 502
    assert response.json()["detail"] == (
        "The AI service returned an invalid match analysis."
    )


def test_match_invalid_response():
    with patch("main.ask_groq", return_value="not json"):
        response = client.post(
            "/match",
            json={"job_description": "Python role"},
        )

    assert response.status_code == 502


def test_match_groq_api_error_is_safe(caplog):
    with patch(
        "main.ask_groq",
        side_effect=RuntimeError("Groq unavailable"),
    ):
        response = client.post(
            "/match",
            json={"job_description": "Python role"},
        )

    assert response.status_code == 502
    assert response.json()["detail"] == (
        "The AI service is temporarily unavailable. Please try again."
    )
    assert "Groq request failed: Groq unavailable" in caplog.text
