export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="ProfileX home">
          <span className="brand-mark">XO</span>
          <span className="brand-name">PROFILE<span>X</span></span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#chat">AI Assistant</a>
          <a href="#matcher">Job Matcher</a>
        </div>
        <button
          className="theme-button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          <span aria-hidden="true">{theme === "dark" ? "○" : "●"}</span>
          <span>{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
      </nav>
    </header>
  );
}
