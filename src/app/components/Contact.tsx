export default function Contact() {
  return (
    <section
      className="contact reveal"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-left">
        <h2 className="contact-title" id="contact-title">
          Get in touch
        </h2>
        <p className="contact-desc">
          Have questions about the event? The organising team are happy to help.
          We&apos;d love to see you there on the day.
        </p>
      </div>
      <div className="contact-emails">
        <a className="email-btn" href="mailto:ja02233@surrey.ac.uk">
          ✉️ ja02233@surrey.ac.uk
        </a>
        <a className="email-btn" href="mailto:as07013@surrey.ac.uk">
          ✉️ as07013@surrey.ac.uk
        </a>
      </div>
    </section>
  );
}
