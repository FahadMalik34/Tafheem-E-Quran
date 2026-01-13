import PageHero from '../components/PageHero';
import AboutSection from '../components/AboutSection';
import MissionSection from '../components/MissionSection';
import { backgrounds, whatsappLink } from '../data/siteData';

const AboutPage = () => (
  <main>
    <PageHero
      eyebrow="About Us"
      title="Welcome to Tafheem-E-Quran"
      subtitle="Discover our mission, certified teachers, and personalized Quran learning approach."
      backgroundStyle={backgrounds.aboutHero}
      primaryLabel="Book a Demo"
      primaryHref={whatsappLink}
    />
    <section className="section-head" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
      <p className="eyebrow">About Us</p>
      <h2>Who We Are</h2>
      <p className="subtitle" style={{ color: '#4d5a50', margin: '0 auto 1rem' }}>
        Learn about our mission, certified teachers, and personalized Quran learning approach.
      </p>
    </section>
    <AboutSection backgroundStyle={backgrounds.about} whatsappLink={whatsappLink} />
    <MissionSection backgroundStyle={backgrounds.mission} />
  </main>
);

export default AboutPage;
