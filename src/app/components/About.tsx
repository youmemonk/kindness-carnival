export default function About() {
  return (
    <section className="about" aria-label="About the event">
      <div className="about-left reveal">
        <p className="section-eyebrow">About the Event</p>
        <h2 className="section-title">Step right up for a day of kindness.</h2>
        <p className="section-body">
          Experience a day of family-friendly games, interactive entertainment,
          and festive activities designed to bring people together for a vital
          cause. Every visit helps provide essential resources and advocacy for
          adoptive families across the country.
        </p>
      </div>

      <div className="about-right reveal" data-delay="1">
        <div className="charity-block">
          <p className="charity-quote">
            Help us build a <em>brighter future</em> for children in care —
            celebrate the power of community.
          </p>
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-num">4hrs</span>
              <span className="stat-label">Of fun</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">Free</span>
              <span className="stat-label">Entry</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">100%</span>
              <span className="stat-label">For Adoption UK</span>
            </div>
          </div>
          <div className="charity-org">🤝 Supporting Adoption UK</div>
        </div>
      </div>
    </section>
  );
}
