export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-index" aria-hidden="true">01 / INTRODUCTION</div>
      <div className="hero-content">
        <div className="eyebrow">ARTIFICIAL INTELLIGENCE · SOFTWARE ENGINEERING</div>
        <h1>Building intelligent systems.<br /><span>Solving real problems.</span></h1>
        <p>
          I'm Rushil Patel, an AI student and aspiring AI Engineer focused on
          Generative AI, LLM-powered applications and intelligent software systems.
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="#projects">Explore Projects <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="#chat">Talk to XO <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="hero-aside">
        <div className="availability"><span></span>Open to AI Engineering internships</div>
        <div className="hero-meta">
          <span>BASED IN</span>
          <strong>Vadodara, Gujarat</strong>
        </div>
      </div>
    </header>
  );
}
