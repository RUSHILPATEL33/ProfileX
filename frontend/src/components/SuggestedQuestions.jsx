const questions = [
  "Tell me about Rushil.",
  "Explain Factory Guardian.",
  "What are his Machine Learning skills?",
  "What are his strongest projects?",
  "Why should a recruiter consider Rushil?",
];

export default function SuggestedQuestions({ onSelect, disabled }) {
  return (
    <div className="suggestions" aria-label="Suggested questions">
      <span>START WITH</span>
      {questions.map((question) => (
        <button key={question} onClick={() => onSelect(question)} disabled={disabled}>
          {question}
        </button>
      ))}
    </div>
  );
}
