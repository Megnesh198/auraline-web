import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ShowcasePurposeSection from "./components/ShowcasePurposeSection";
import ContactStudioFooter from "./components/ContactStudioFooter";
import WhatsAppButton from "./components/WhatsAppButton";

export default function HomePage() {
  return (
    <main
      id="top"
      className="relative min-h-screen w-full bg-neutral-950 text-white"
    >
      <Navbar />
      <HeroSection />
      <ShowcasePurposeSection />
      <ContactStudioFooter />
      <WhatsAppButton />
    </main>
  );
}