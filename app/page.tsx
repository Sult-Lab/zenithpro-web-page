import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import Segments from "@/components/Segments";
import OfflineSignature from "@/components/OfflineSignature";
import Payments from "@/components/Payments";
import RequestDemoSection from "@/components/RequestDemoSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeatureGrid />
      <Segments />
      <OfflineSignature />
      <Payments />
      <RequestDemoSection />
      <Footer />
    </main>
  );
}
