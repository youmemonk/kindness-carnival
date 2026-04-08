const GCAL_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=Kindness+Carnival+2026' +
  '&dates=20260501T143000Z%2F20260501T183000Z' +
  '&details=A+community+celebration+organized+by+University+of+Surrey+students%2C+supporting+Adoption+UK.+Family-friendly+games%2C+entertainment+and+festive+activities.+Free+entry!' +
  '&location=The+Front+Room%2C+University+of+Surrey+Students+Union%2C+Stag+Hill+Campus%2C+GU2+7XH';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=The+Front+Room+University+of+Surrey+Students+Union+Stag+Hill+Campus+GU2+7XH';

export default function InfoStrip() {
  return (
    <div className="info-strip">
      <a
        className="info-cell-link reveal"
        data-delay="1"
        id="date"
        href={GCAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Add Kindness Carnival to your calendar"
      >
        <p className="info-cell-label">Date &amp; Time</p>
        <p className="info-cell-value">Thu 1st May 2026</p>
        <p className="info-cell-sub">3:30 PM – 7:30 PM</p>
        <span className="info-cell-hint">📅 Add to calendar →</span>
      </a>

      <a
        className="info-cell-link reveal"
        data-delay="2"
        id="venue"
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open venue in Google Maps"
      >
        <p className="info-cell-label">Venue</p>
        <p className="info-cell-value">The Front Room</p>
        <p className="info-cell-sub">
          University of Surrey, Students Union
          <br />
          Stag Hill Campus, GU2 7XH
        </p>
        <span className="info-cell-hint">📍 Open in Maps →</span>
      </a>

      <div className="info-cell reveal" data-delay="3">
        <p className="info-cell-label">Organised By</p>
        <p className="info-cell-value">Surrey Students</p>
        <p className="info-cell-sub">In partnership with Adoption UK</p>
      </div>
    </div>
  );
}
