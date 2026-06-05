import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MenuSection from "./components/MenuSection";
import AboutSection from "./components/AboutSection";
import AtmosphereSection from "./components/AtmosphereSection";
import ReservationSection from "./components/ReservationSection";
import TestimonialsSection from "./components/TestimonialsSection";
import Footer from "./components/Footer";
import MouseTrail from "./components/MouseTrail";

export default function Home() {
  return (
    <>
      <MouseTrail />
      <Navbar />
      <main>
        <HeroSection />
        <MenuSection />
        <AboutSection />
        <AtmosphereSection />
        <ReservationSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
