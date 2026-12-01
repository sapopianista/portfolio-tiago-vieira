import { Header } from "@/components/layout/Header";
import { SocialSidebar } from "@/components/layout/SocialSidebar";
import { Story3DWrapper } from "@/components/sections/Story3DWrapper";
import { CareerSection } from "@/components/sections/CareerSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactFooter } from "@/components/sections/ContactFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <Header />
      <SocialSidebar />

      <main>
        {/* Acts 1–3: Hero + Sobre Mim + O Que Eu Faço (with sticky 3D Avatar & Gamer Clean Setup) */}
        <Story3DWrapper />

        {/* Act 4: Career Timeline & Academic Education */}
        <CareerSection />

        {/* Act 5: Featured Projects Carousel */}
        <ProjectsSection />

        {/* Act 6: Categorized Tech Stack */}
        <SkillsSection />
      </main>

      {/* Act 7: Editorial Contact Footer */}
      <ContactFooter />
    </div>
  );
}
