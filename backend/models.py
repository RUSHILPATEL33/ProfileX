from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid")


class Contact(StrictModel):
    phone: str
    email: str


class Education(StrictModel):
    institution: str
    degree: str
    specialization: str
    period: str
    cgpa: float | None = None
    percentage: float | None = None
    coursework: list[str] = Field(default_factory=list)


class Project(StrictModel):
    name: str
    description: str
    technologies: list[str]
    highlights: list[str] = Field(default_factory=list)
    github: str | None = None
    demo: str | None = None


class CandidateProfile(StrictModel):
    name: str
    full_name: str
    headline: str
    summary: str
    location: str
    contact: Contact
    education: list[Education]
    skills: list[str]
    skill_categories: dict[str, list[str]]
    projects: list[Project]
    experience: list[str] = Field(default_factory=list)
    certifications: list[str] = Field(default_factory=list)
    achievements: list[str] = Field(default_factory=list)
    social_links: dict[str, str]


class ChatRequest(StrictModel):
    session_id: str = Field(min_length=1, max_length=128)
    question: str = Field(min_length=1, max_length=2000)


class ChatResponse(StrictModel):
    session_id: str
    answer: str


class MatchRequest(StrictModel):
    job_description: str = Field(min_length=1, max_length=12000)


class MatchAnalysis(StrictModel):
    suitability_score: int = Field(ge=0, le=100)
    matching_skills: list[str]
    candidate_strengths: list[str]
    unverified_requirements: list[str]
    missing_evidence: list[str]
    relevant_projects: list[str]
    interview_recommendation: Literal["strong_yes", "yes", "maybe", "no"]
    explanation: str


class ClearResponse(StrictModel):
    session_id: str
    status: Literal["cleared"]
