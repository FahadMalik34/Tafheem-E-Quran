const CallToAction = ({ backgroundStyle, whatsappLink }) => (
  <section className="cta">
    <div className="cta-text">
      <h2>Register Your Account and Demo Class</h2>
      <p>Access expert Quran tutors, flexible online classes, and a supportive Islamic learning environment.</p>
      <a className="btn primary" href={whatsappLink} target="_blank" rel="noreferrer">
        Register on WhatsApp
      </a>
    </div>
    <div className="cta-image" role="presentation" style={backgroundStyle} />
  </section>
);

export default CallToAction;
