import { useState } from "react";
import { toast } from "react-toastify";
import AnimatedSection from "../Home/AnimatedSection.jsx";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Note: this is a demo form with no backend endpoint yet.
    // Wire this up to a real /api/contact route to actually send messages.
    setSubmitted(true);
    toast.success("Message captured locally — connect a backend endpoint to send it for real.");
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-12">
        <AnimatedSection>
          <span className="text-xs uppercase tracking-wide font-medium text-coral">Contact</span>
          <h2 className="font-serif text-3xl font-semibold text-ink mt-2 mb-4">
            Get in touch
          </h2>
          <p className="text-ink-soft mb-8">
            Questions about the research, the model pipeline, or piloting this
            at your clinic — reach out.
          </p>
          <div className="space-y-4 text-sm text-ink-soft">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-deep" /> contact@fertility-ai-demo.example
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-deep" /> +1 (555) 010-0100
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-deep" /> Final Year Project, Dept. of AI/CS
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="bg-surface border border-line rounded-lg p-6">
          {submitted ? (
            <p className="text-sm text-ink-soft">
              Thanks, {form.name || "there"} — this demo form doesn't send email yet,
              but your message would be captured here once a backend endpoint is added.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink-soft mb-1">Name</label>
                <input
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded border border-line px-3 py-2 text-sm bg-canvas focus:outline-none focus:ring-2 focus:ring-deep/40 focus:border-deep"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-soft mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded border border-line px-3 py-2 text-sm bg-canvas focus:outline-none focus:ring-2 focus:ring-deep/40 focus:border-deep"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-soft mb-1">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded border border-line px-3 py-2 text-sm bg-canvas focus:outline-none focus:ring-2 focus:ring-deep/40 focus:border-deep"
                />
              </div>
              <button
                type="submit"
                className="bg-deep hover:bg-deep-dark text-white text-sm font-medium rounded px-5 py-2.5"
              >
                Send message
              </button>
            </form>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}
