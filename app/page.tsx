import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TeachingSection from "./components/TeachingSection";
import MissionSection from "./components/MissionSection";
import VideoSection from "./components/VideoSection";
import MosaicDivider from "./components/MosaicDivider";
import KingOfGlorySection from "./components/KingOfGlorySection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* All page content — sits above the sticky footer (z-index 1) */}
      <div style={{ position: "relative", zIndex: 1, backgroundColor: "#f7f4ee" }}>
        <Navbar />
        <Hero />
        <TeachingSection />
        <MissionSection />
        <MosaicDivider reverse />
        <VideoSection />
        <MosaicDivider />
        <KingOfGlorySection />
        <CTASection />
      </div>

      {/* Footer is sticky at bottom (z-index 0) — revealed as content scrolls away */}
      <Footer />
    </main>
  );
}
