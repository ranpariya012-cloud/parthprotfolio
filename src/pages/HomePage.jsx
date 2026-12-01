import PageTransition from '../components/PageTransition';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import AboutSection from '../sections/AboutSection';
import SkillsSection from '../sections/SkillsSection';
import ExperienceTimeline from '../sections/ExperienceTimeline';
import ProjectShowcase from '../sections/ProjectShowcase';
import EducationTimeline from '../sections/EducationTimeline';
import CertificateGallery from '../sections/CertificateGallery';
import ServicesSection from '../sections/ServicesSection';
import ContactSection from '../sections/ContactSection';

export default function HomePage() {
  return (
    <PageTransition>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ExperienceTimeline />
        <ProjectShowcase />
        <EducationTimeline />
        <CertificateGallery />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </PageTransition>
  );
}
