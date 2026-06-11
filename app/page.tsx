import Navbar from "@/features/site/components/Navbar";
import Hero from "@/features/site/components/Hero";
import HowItWorks from "@/features/site/components/HowItWorks";
import MoodSection from "@/features/site/components/MoodSection";
import CTASection from "@/features/site/components/CTASection";
import Footer from "@/features/site/components/Footer";

export default function Home() {
  return (
    <div className="bg-zinc-950 min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <MoodSection />
      <CTASection />
      <Footer />
    </div>
  );
}
