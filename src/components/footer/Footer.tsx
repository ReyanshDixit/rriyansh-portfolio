export function Footer() {
  return (
    <footer className="paper-footer">
      <aside className="portfolio-notes" aria-label="Engineering notes">
        <blockquote>Good engineering makes trade-offs visible.</blockquote>
        <blockquote>Build for the person who has to use it, and the one who has to maintain it.</blockquote>
      </aside>
      <div>
        <nav aria-label="Quick links">
          <a href="/">Home Page</a>
          <a href="/#projects">Projects</a>
        </nav>
        <nav aria-label="Legal">
          <a href="/terms-of-service">Terms of Service</a>
          <a href="/privacy-policy">Privacy Policy</a>
        </nav>
      </div>
      <small>© All Rights Reserved</small>
    </footer>
  );
}
