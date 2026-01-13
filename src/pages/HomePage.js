import Hero from '../components/Hero';
import CallToAction from '../components/CallToAction';
import Stats from '../components/Stats';
import CourseGrid from '../components/CourseGrid';
import AboutSection from '../components/AboutSection';
import MissionSection from '../components/MissionSection';
import ContactSection from '../components/ContactSection';
import { courses, stats, whatsappNumber, whatsappLink, backgrounds } from '../data/siteData';

const HomePage = () => (
  <main>
    <Hero backgroundStyle={backgrounds.hero} whatsappLink={whatsappLink} />
    <CallToAction backgroundStyle={backgrounds.cta} whatsappLink={whatsappLink} />
    <Stats items={stats} />
    <CourseGrid courses={courses} whatsappLink={whatsappLink} />
    <AboutSection backgroundStyle={backgrounds.about} whatsappLink={whatsappLink} />
    <MissionSection backgroundStyle={backgrounds.mission} />
    <ContactSection whatsappNumber={whatsappNumber} whatsappLink={whatsappLink} />
  </main>
);

export default HomePage;
