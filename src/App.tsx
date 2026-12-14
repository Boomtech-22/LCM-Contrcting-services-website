import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {CallToActionSection} from './components/CallToActionSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProjectGallerySection} from './components/ProjectGallerySection';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseUsSection} from './components/WhyChooseUsSection';
import type {ProjectTypeOption} from './data/projects';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] =
    useState<ProjectTypeOption>('Pole Barn Construction');
  const [focusTrigger, setFocusTrigger] = useState(0);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleRequestEstimate = (projectType?: ProjectTypeOption) => {
    if (projectType) {
      setSelectedProjectType(projectType);
    }
    scrollToSection('contact');
    setFocusTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F2] text-[#18191C]">
      <Navbar onRequestEstimate={() => handleRequestEstimate()} />

      <main className="flex-1">
        <HeroSection
          onRequestEstimate={() => handleRequestEstimate()}
          onExploreWork={() => scrollToSection('projects')}
        />

        <ServicesSection
          onSelectServiceEstimate={(projectType) =>
            handleRequestEstimate(projectType)
          }
        />

        <WhyChooseUsSection />

        <ProjectGallerySection
          onRequestSimilarEstimate={(projectType) =>
            handleRequestEstimate(projectType)
          }
        />

        <CallToActionSection
          onRequestEstimate={() => handleRequestEstimate()}
        />

        <AboutSection onRequestEstimate={() => handleRequestEstimate()} />

        <ContactSection
          selectedProjectType={selectedProjectType}
          onProjectTypeChange={setSelectedProjectType}
          focusTrigger={focusTrigger}
        />
      </main>

      <Footer
        onSelectServiceEstimate={(projectType) =>
          handleRequestEstimate(projectType)
        }
      />
    </div>
  );
}
