import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

// Porto Imports
import { Footer } from "@/components/footer";
import { Grid } from "@/components/grid";
import { FloatingNav } from "@/components/ui/floating-nav";
import { RecentProjects } from "@/components/recent-projects";
import { navItems } from "@/data";
import CardSection from "@/components/card/CardSection";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen text-white font-sans selection:bg-purple-500/30 relative flex flex-col items-center justify-center overflow-clip sm:px-10 px-5">
      <FloatingNav navItems={navItems} />

      <div className="relative w-full max-w-7xl mx-auto">
        <ScrollyCanvas />
        <Overlay />
      </div>

      <div className="w-full max-w-7xl relative z-20 bg-[#121212]">
        <Projects />
      </div>

      {/* Porto Components Below */}
      <div className="w-full max-w-7xl relative z-20">
        <Grid /> 
        <CardSection />
        <RecentProjects />
        <Footer />
      </div>
    </main>
  );
}
