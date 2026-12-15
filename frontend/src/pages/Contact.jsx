import AnimatedSection from "../components/Home/AnimatedSection.jsx";
import ContactForm from "../components/ContactForm/ContactForm.jsx";

export default function Contact() {
  return (
    <>
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-4 text-center">
        <AnimatedSection>
          <span className="text-xs uppercase tracking-wide font-medium text-coral">Contact</span>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-2">
            We'd like to hear from you
          </h1>
        </AnimatedSection>
      </section>
      <ContactForm />
    </>
  );
}
