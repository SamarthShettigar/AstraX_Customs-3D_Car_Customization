import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import Footer from "./Footer";
import yogin from "../assets/team/yogin.png";
import samarth from "../assets/team/samarth.png";
import sujan from "../assets/team/sujan.png";
import vinyas from "../assets/team/vinyas.png";
import linkedinIcon from "../assets/socials/linkedin.png";

const creators = [
  {
    name: "Yogin Kumar",
    role: "Team Lead",
    email: "yoginkumar38@gmail.com",
    img: yogin,
    linkedin: "https://www.linkedin.com/in/yogin-kumar-9a7a6a372",
  },
  {
    name: "Samarth",
    role: "Member",
    email: "samarthgs123@gmail.com",
    img: samarth,
    linkedin: "https://www.linkedin.com/in/samarthgs",
  },
  {
    name: "Sujan Kumar K",
    role: "Member",
    email: "mail4sujankumar@gmail.com",
    img: sujan,
    linkedin: "https://www.linkedin.com/in/sujan-kumar-k/",
  },
  {
    name: "Vinyas",
    role: "Member",
    email: "vinyaskulal889@gmail.com",
    img: vinyas,
    linkedin: "https://www.linkedin.com/in/vnyas/",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError("EmailJS is not configured. Check your .env file and restart the dev server.");
      return;
    }

    setSending(true);
    setError("");

    const formData = new FormData(form);
    const templateParams = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      time: new Date().toLocaleString(),
    };

    try {
      await emailjs.send(serviceId, templateId, templateParams, { publicKey });
      form.reset();
      setSubmitted(true);
    } catch (err) {
      console.error("EmailJS error:", err);
      setError("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020409] text-white flex flex-col justify-between pt-28 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(10,102,255,0.16),transparent_55%)] pointer-events-none" />

      <main className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 space-y-12">
        {/* Section Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-2">
            <span className="h-[2px] w-10 md:w-14 bg-gradient-to-r from-transparent via-[#0A66FF] to-[#3898FF] rounded-full shadow-[0_0_10px_#0A66FF]" />
            <span className="text-sm sm:text-base font-medium tracking-wide text-gray-200">
              Connect With Us
            </span>
            <span className="h-[2px] w-10 md:w-14 bg-gradient-to-l from-transparent via-[#0A66FF] to-[#3898FF] rounded-full shadow-[0_0_10px_#0A66FF]" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold italic tracking-tight text-white">
            Contact <span className="text-[#0A66FF]">Creators</span>
          </h1>
        </div>

        {/* 4 Creators Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {creators.map((creator) => (
            <div
              key={creator.name}
              className="bg-[#080d18]/90 border border-white/10 hover:border-[#0A66FF]/50 rounded-2xl p-5 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)] hover:shadow-[0_0_28px_rgba(10,102,255,0.2)] transition-all duration-200 flex flex-col items-center text-center"
            >
              <div className="w-28 h-28 rounded-2xl overflow-hidden border border-[#0A66FF]/40 mb-4 bg-black/40">
                <img
                  src={creator.img}
                  alt={creator.name}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <h2 className="text-lg font-bold text-white">{creator.name}</h2>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3898FF] mt-0.5">
                {creator.role}
              </p>
              <a
                href={`mailto:${creator.email}`}
                className="text-xs text-gray-300 hover:text-[#3898FF] mt-1.5 break-all transition"
              >
                {creator.email}
              </a>

              <div className="flex items-center justify-center mt-4 pt-4 border-t border-white/10 w-full">
                <a
                  href={creator.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${creator.name} LinkedIn`}
                  title={`${creator.name} LinkedIn`}
                  className="inline-flex items-center justify-center p-1.5 rounded-xl hover:scale-110 transition-transform"
                >
                  <img
                    src={linkedinIcon}
                    alt="LinkedIn"
                    className="w-7 h-7 object-contain rounded-md"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Get in Touch Section Below */}
        <div className="w-full grid md:grid-cols-5 gap-8 bg-[#080d18]/85 border border-white/10 rounded-2xl p-8 md:p-10 backdrop-blur-md shadow-2xl">
          <div className="md:col-span-2 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[2px] w-8 bg-gradient-to-r from-transparent via-[#0A66FF] to-[#3898FF] rounded-full shadow-[0_0_8px_#0A66FF]" />
                <p className="text-xs uppercase tracking-[0.22em] text-[#3898FF] font-semibold">
                  Get in Touch
                </p>
              </div>
              <h2 className="text-3xl font-extrabold italic tracking-tight mb-3">
                Astra<span className="text-[#0A66FF]">X</span> Customs
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Have a custom build in mind or want to collaborate with our team? Reach out and we&apos;ll get back to you.
              </p>
            </div>

            <div className="space-y-4 text-sm text-gray-300">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#0A66FF]" />
                <span>contact@astraxcustoms.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#0A66FF]" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-[#0A66FF]" />
                <span>Bantakal, Udupi</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#0A66FF]" />
                <h3 className="text-xl font-semibold">Message Received</h3>
                <p className="text-gray-400 text-sm max-w-sm">
                  Thanks for reaching out to AstraX Customs. Our team will review your message shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-5 py-2 rounded-xl border border-white/20 text-sm hover:bg-white/10 transition cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                    Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#0A66FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#0A66FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about the car model or customization you want..."
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#0A66FF] resize-none"
                  />
                </div>
                {error && (
                  <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0A66FF] hover:bg-[#1a75ff] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl shadow-[0_0_20px_rgba(10,102,255,0.4)] transition cursor-pointer"
                >
                  <span>{sending ? "Sending..." : "Send Message"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
