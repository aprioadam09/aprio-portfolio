import { ProjectArchive } from "@/components/archive/ProjectArchive";
import { CapabilitiesSection } from "@/components/capabilities/CapabilitiesSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { HeroSection } from "@/components/hero/HeroSection";
import { SacredTimeline } from "@/components/timeline/SacredTimeline";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <CapabilitiesSection />
      <SacredTimeline />
      <ProjectArchive />
      <ContactSection />
    </div>
  );
}
