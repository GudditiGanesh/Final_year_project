import Hero from "../components/Home/Hero.jsx";
import WaveDivider from "../components/Home/WaveDivider.jsx";
import JourneySection from "../components/Home/JourneySection.jsx";
import AboutSection from "../components/Home/AboutSection.jsx";
import FeaturesSection from "../components/Home/FeaturesSection.jsx";
import AITechnologySection from "../components/Home/AITechnologySection.jsx";
import Statistics from "../components/Home/Statistics.jsx";
import Testimonials from "../components/Testimonials/Testimonials.jsx";
import FAQ from "../components/FAQ/FAQ.jsx";
import ContactForm from "../components/ContactForm/ContactForm.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <WaveDivider />
      <JourneySection />
      <AboutSection />
      <FeaturesSection />
      <AITechnologySection />
      <Statistics />
      <Testimonials />
      <FAQ />
      <ContactForm />
    </>
  );
}
