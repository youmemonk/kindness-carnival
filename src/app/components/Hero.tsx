export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-label">
        <span className="hero-label-dot" />
        Supporting Adoption UK
      </div>

      <h1 className="hero-title" id="hero-title">
        <span className="t-coral">KINDNESS</span>
        <span className="t-outline">CARNIVAL</span>
        2026
      </h1>

      <div className="hero-pills">
        <span className="hero-pill">📅 1st May 2026</span>
        <span className="hero-pill">🕒 3:30 – 7:30 PM</span>
        <span className="hero-pill">📍 The Front Room, Surrey</span>
        <span className="hero-pill hero-pill--coral">Free Entry</span>
      </div>

      <div className="hero-foot">
        <p className="hero-desc">
          A community celebration organized by University of Surrey students.
          Join us for a day of family-friendly games, entertainment, and festive
          activities — all in support of children in care. Everyone welcome.
        </p>
        <a className="hero-cta" href="#banner">
          Join the Carnival <span className="cta-arrow">→</span>
        </a>
      </div>
    </section>
  );
}
