const skills = [
  { name: "Python", status: "Implemented in projects" },
  { name: "Generative AI", status: "Currently learning" },
  { name: "LLM APIs", status: "Implemented in projects" },
  { name: "FastAPI", status: "Implemented in projects" },
  { name: "Prompt Engineering", status: "Implemented in projects" },
  { name: "Pydantic", status: "Implemented in projects" },
  { name: "Machine Learning", status: "Implemented in projects" },
  { name: "Deep Learning", status: "Practiced" },
  { name: "NLP", status: "Implemented in projects" },
  { name: "JavaScript", status: "Practiced" },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-kicker">02 / PROFILE</div>
      <div className="about-grid">
        <div>
          <p className="section-label">ABOUT RUSHIL</p>
          <h2>Building intelligent applications with AI.</h2>
        </div>
        <div className="about-copy">
          <p>
            Artificial Intelligence student at Parul University, exploring
            Generative AI, LLM-powered applications and intelligent software systems.
          </p>
          <dl>
            <div><dt>Education</dt><dd>B.Tech Artificial Intelligence · Parul University</dd></div>
            <div><dt>Current focus</dt><dd>Generative AI · LLM Applications · AI Agents</dd></div>
            <div><dt>Career direction</dt><dd>AI Engineering Internship</dd></div>
          </dl>
        </div>
      </div>
      <div className="skill-list" aria-label="Technical skills">
        {skills.map((skill, index) => (
          <span key={skill.name}>
            <em>{String(index + 1).padStart(2, "0")}</em>
            <span><strong>{skill.name}</strong><small>{skill.status}</small></span>
          </span>
        ))}
      </div>
    </section>
  );
}
