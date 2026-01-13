const Hero = ({ backgroundStyle, whatsappLink }) => (
  <section id="home" className="hero" style={backgroundStyle}>
    <div className="overlay" />
    <div className="hero-content">
      <p className="eyebrow">Online Quran Learning</p>
      <img 
        src="/images/bismillah.png" 
        alt="Bismillah ir-Rahman ir-Raheem" 
        className="bismillah-img"
      />
      <p className="subtitle">Start your Quran journey with patience, love, and expert teachers.</p>
      <div className="hero-actions">
        <a className="btn primary" href={whatsappLink} target="_blank" rel="noreferrer">
          Register Now
        </a>
        <a className="btn secondary" href="#courses">
          Explore Courses
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
