const CourseGrid = ({ courses, whatsappLink }) => (
  <section id="courses" className="courses">
    <div className="section-head">
      <p className="eyebrow">Choose a Path</p>
      <h2>Pick Your Suitable Course</h2>
      <p className="subtitle">Personalized one-on-one online classes for every level and age.</p>
    </div>
    <div className="course-grid">
      {courses.map((course) => (
        <article key={course.title} className="course-card">
          <span className="course-ribbon" aria-hidden="true" />

          <div className="course-figure">
            <div className="course-image" style={{ backgroundImage: `url(${course.image})` }} aria-hidden />
          </div>

          <div className="course-body">
            <h3 className="course-title">{course.title}</h3>
            <p className="course-desc">{course.description || 'One-on-one, at your pace with a dedicated tutor.'}</p>

            <div className="course-price-band">
              <div className="course-price-block">
                <span className="course-price">{course.weekly}</span>
                <span className="course-price-label">per week</span>
              </div>
              <div className="course-rating-block">
                <span className="stars">★★★★☆</span>
                <span className="rating-line" />
                <span className="course-monthly">{course.monthly} per month</span>
              </div>
            </div>

            <span className="rating-text">{course.rating}</span>
          </div>

          <a className="course-cta" href={whatsappLink} target="_blank" rel="noreferrer">
            Register on WhatsApp
          </a>
        </article>
      ))}
    </div>
  </section>
);

export default CourseGrid;
