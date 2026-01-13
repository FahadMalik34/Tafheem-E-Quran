const MissionSection = ({ backgroundStyle }) => (
  <section className="mission">
    <div className="mission-text">
      <p className="eyebrow">Our Mission</p>
      <h2>Spreading the Light of the Quran</h2>
      <p>
        We provide high-quality, personalized online Quran education for all ages and backgrounds. Our goal is to nurture
        a deep connection through proper Tajweed, understanding, and memorization.
      </p>
      <p>Guided by compassionate instructors, we ensure every learner progresses with confidence and clarity.</p>
    </div>
    <div className="mission-image" role="presentation" style={backgroundStyle} />
  </section>
);

export default MissionSection;
