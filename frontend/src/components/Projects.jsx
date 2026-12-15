const projects = [
  {
    name: "ProfileX",
    category: "AI Application Development",
    description: "A profile-grounded personal AI representative with streaming LLM responses, session memory and evidence-based job matching.",
    stack: "Python · FastAPI · Groq · Pydantic · React",
    github: "https://github.com/RUSHILPATEL33/ProfileX",
  },
  {
    name: "Factory Guardian",
    category: "Machine Learning Foundation",
    description: "End-to-end remaining useful life prediction using NASA C-MAPSS data, a FastAPI backend and React dashboard.",
    stack: "Python · Scikit-learn · FastAPI · React",
    github: "https://github.com/RUSHILPATEL33/Factory_Guardian",
    demo: "https://factory-guardian-frontend.vercel.app/",
  },
  {
    name: "Mental Health Score",
    category: "ML Application",
    description: "An end-to-end model application for predicting mental health scores, with preprocessing, evaluation and model serialization.",
    stack: "Python · Scikit-learn · FastAPI · Pandas",
    github: "https://github.com/RUSHILPATEL33/Mental-Health-Score",
    demo: "https://mental-health-score-henna.vercel.app/",
  },
  {
    name: "SMS Spam Classifier",
    category: "NLP Foundation",
    description: "TF-IDF spam classification across 5,572 messages, evaluated with multiple models and leakage-safe feature extraction.",
    stack: "Python · TF-IDF · Scikit-learn · NLP",
    github: "https://github.com/RUSHILPATEL33/sms-spam-classifier",
  },
  {
    name: "Mini Git",
    category: "Software Engineering Foundation",
    description: "A Java command-line version control system with repository initialization, staging, commits and SHA-1 hashing.",
    stack: "Java · SHA-1 · CLI",
    github: "https://github.com/RUSHILPATEL33/Mini-Git-java",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-kicker">03 / SELECTED WORK</div>
      <div className="projects-heading">
        <div><p className="section-label">PROJECTS</p><h2>Selected work</h2></div>
        <p>AI application development, machine learning foundations and practical software engineering.</p>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-row" key={project.name}>
            <div className="project-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="project-main">
              <span>{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <small>{project.stack}</small>
            </div>
            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo <span>↗</span></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
