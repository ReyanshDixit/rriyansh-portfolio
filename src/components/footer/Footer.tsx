export function Footer() {
  return (
    <footer className="sketch compact-footer">
      <strong>Reyansh Dixit</strong>
      <nav className="portfolio-nav" aria-label="Portfolio">
        <a href="#projects">Projects</a>
        <a href="#workflow">How I Worked</a>
        <a href="/skills">Skills</a>
        <a href="/insights">Insights</a>
        <a href="/certificates">Certificates</a>
        <a href="#contact">Contact</a>
      </nav>
      <nav className="legal-nav" aria-label="Legal">
        <a href="/terms-of-service">Terms of Service</a>
        <a href="/privacy-policy">Privacy Policy</a>
      </nav>
      <small>© All rights reserved</small>
    </footer>
  );
}
