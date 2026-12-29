import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { MaterialsSection } from "@/components/home/MaterialsSection";
import { StudioIntro } from "@/components/home/StudioIntro";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <SelectedProjects />
        <PhilosophySection />
        <MaterialsSection />
        <StudioIntro />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
