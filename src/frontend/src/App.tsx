import { Toaster } from "@/components/ui/sonner";
import AboutSection from "./components/AboutSection";
import ClassesSection from "./components/ClassesSection";
import ContactSection from "./components/ContactSection";
import FacilitiesSection from "./components/FacilitiesSection";
import Footer from "./components/Footer";
import GallerySection from "./components/GallerySection";
import HeroSection from "./components/HeroSection";
import MembershipPlans from "./components/MembershipPlans";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-gym-dark font-sans">
      <Toaster />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FacilitiesSection />
        <MembershipPlans />
        <ClassesSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
