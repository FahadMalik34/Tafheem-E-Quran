const PageHero = ({ eyebrow, title, subtitle, backgroundStyle, primaryLabel, primaryHref, secondaryLabel, secondaryHref }) => (
  <section className="hero" style={backgroundStyle}>
    <div className="overlay" />
    <div className="hero-content">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1>{title}</h1>
      {subtitle ? <p className="subtitle">{subtitle}</p> : null}
      <div className="hero-actions">
        {primaryLabel && primaryHref ? (
          <a className="btn primary" href={primaryHref} target="_blank" rel="noreferrer">
            {primaryLabel}
          </a>
        ) : null}
        {secondaryLabel && secondaryHref ? (
          <a className="btn secondary" href={secondaryHref}>
            {secondaryLabel}
          </a>
        ) : null}
      </div>
    </div>
  </section>
);

export default PageHero;
