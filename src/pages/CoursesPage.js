import PageHero from '../components/PageHero';
import CourseGrid from '../components/CourseGrid';
import CallToAction from '../components/CallToAction';
import Stats from '../components/Stats';
import { courses, stats, whatsappLink, backgrounds } from '../data/siteData';

const CoursesPage = () => (
  <main>
    <PageHero
      eyebrow="Courses"
      title="Pick the Right Path"
      subtitle="Explore our one-on-one online classes tailored for every level and age."
      backgroundStyle={backgrounds.coursesHero}
      primaryLabel="Register on WhatsApp"
      primaryHref={whatsappLink}
    />
    <section className="section-head" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
      <p className="eyebrow">Courses</p>
      <h2>Pick the Right Path</h2>
      <p className="subtitle" style={{ color: '#4d5a50', margin: '0 auto 1rem' }}>
        Explore our one-on-one online classes tailored for every level and age.
      </p>
    </section>
    <Stats items={stats} />
    <CourseGrid courses={courses} whatsappLink={whatsappLink} />
    <CallToAction backgroundStyle={backgrounds.cta} whatsappLink={whatsappLink} />
  </main>
);

export default CoursesPage;
