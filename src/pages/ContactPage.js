import PageHero from '../components/PageHero';
import ContactSection from '../components/ContactSection';
import CallToAction from '../components/CallToAction';
import { whatsappNumber, whatsappLink, backgrounds } from '../data/siteData';

const ContactPage = () => (
  <main>
    <PageHero
      eyebrow="Contact Us"
      title="We Are Here to Help"
      subtitle="Reach us for demo classes, enrollment, or any questions."
      backgroundStyle={backgrounds.contactHero}
      primaryLabel="WhatsApp Us"
      primaryHref={whatsappLink}
      secondaryLabel="Call Now"
      secondaryHref="tel:+923164534306"
    />
    <section className="section-head" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
      <p className="eyebrow">Contact Us</p>
      <h2>We Are Here to Help</h2>
      <p className="subtitle" style={{ color: '#4d5a50', margin: '0 auto 1rem' }}>
        Reach us for demo classes, enrollment, or any questions.
      </p>
    </section>
    <ContactSection whatsappNumber={whatsappNumber} whatsappLink={whatsappLink} />
    <CallToAction backgroundStyle={backgrounds.cta} whatsappLink={whatsappLink} />
  </main>
);

export default ContactPage;
