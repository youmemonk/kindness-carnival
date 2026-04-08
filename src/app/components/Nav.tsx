// src/app/components/Nav.tsx
export default function Nav() {
  return (
    <header>
      <nav className="nav" aria-label="Main navigation">
        <a className="nav-logo" href="/">
          Kindness<em>Carnival</em>
        </a>
        <div className="nav-links">
          <a
            className="nav-link"
            href="https://www.google.com/maps/search/?api=1&query=The+Front+Room+University+of+Surrey+Students+Union+Stag+Hill+Campus+GU2+7XH"
            target="_blank"
            rel="noopener noreferrer"
          >
            📍 Venue
          </a>
          <a className="nav-link" href="#contact">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
