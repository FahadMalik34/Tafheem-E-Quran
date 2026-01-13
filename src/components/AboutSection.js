const AboutSection = ({ backgroundStyle, whatsappLink }) => (
  <section id="about" className="about">
    <div className="about-image" role="presentation" style={backgroundStyle} />
    <div className="about-text">
      <p className="eyebrow">About Us</p>
      <h2>Welcome to Tafheem-E-Quran</h2>
      <p>
        We are your trusted online platform for learning the Holy Quran with understanding and devotion. Our certified
        male and female teachers make learning accessible, structured, and personalized.
      </p>
      <p>
        Whether you are beginning with Noorani Qaida, perfecting Tajweed, or seeking advanced Tafseer and memorization,
        we tailor one-on-one sessions to your goals.
      </p>
      <a className="btn primary" href={whatsappLink} target="_blank" rel="noreferrer">
        Book a Demo Class
      </a>
    </div>
  </section>
);

export default AboutSection;
