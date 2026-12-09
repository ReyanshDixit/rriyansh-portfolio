export function Footer() {
  return (
    <footer className="paper-footer">
      <h2>Thanks for visiting</h2>
      <div>
        <nav aria-label="Quick links">
          <strong>Quick Links</strong>
          <a href="/">Home Page</a>
          <a href="/#projects">Projects</a>
          <a href="/#contact">Connect with me</a>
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
