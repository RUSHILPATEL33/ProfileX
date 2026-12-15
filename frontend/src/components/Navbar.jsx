export default function Navbar({ theme, onToggleTheme }) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="brand" href="#top" aria-label="ProfileX home">
        <span className="brand-mark">PX</span>
        <span><strong>ProfileX</strong><small>Rushil Patel · AI Student</small></span>
      </a>
      <div className="nav-actions">
        <a href="https://github.com/RUSHILPATEL33" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/rushil-patel-487054312" target="_blank" rel="noreferrer">LinkedIn</a>
        <button className="icon-button" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          {theme === "dark" ? "☀" : "☾"}
        </button>
      </div>
    </nav>
  );
}
