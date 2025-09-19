import React from "react";
import { WhyAttendSection } from "./components/WhyAttendSection";
import { ScheduleSection } from "./components/ScheduleSection";
import { VenueSection } from "./components/VenueSection";
import { LegacySection } from "./components/LegacySection";
import { BottomBanner } from "./components/BottomBanner";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { SpeakersSection } from "./components/SpeakersSection";
import backgroundImg from "./assets/illustrations/venue-bg.svg";
import { VideoBanner } from "./components/VideoBanner";

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased min-h-screen">
      <Header />
      <HeroSection />
      <VideoBanner />
      <AboutSection />
      <WhyAttendSection />
      <ScheduleSection />
      <SpeakersSection />
      <section
        className="py-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImg})` }}
      >
        <VenueSection />
        <LegacySection />
        <BottomBanner />
      </section>
      <Footer />
    </div>
  );
};

export default App;
