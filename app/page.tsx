import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen text-white font-sans selection:bg-purple-500/30">
      <div className="relative">
        <ScrollyCanvas />
        <Overlay />
      </div>
      <Projects />
      
      {/* Footer */}
      <footer className="bg-[#0a0a0a] py-8 text-center text-sm text-neutral-500 border-t border-white/5">
        <p>© {new Date().getFullYear()} Creative Developer. All rights reserved.</p>
      </footer>
    </main>
  );
}
