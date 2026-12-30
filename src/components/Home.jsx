import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import logo from "../assets/Logo/AstraX_Logo.png";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#020409] flex items-center justify-center text-center text-white overflow-hidden">
      {/* Studio car background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-car.jpg"
          alt="Black sports coupe front view with glowing blue headlights"
          className="w-full h-full object-cover object-center select-none"
        />
        {/* Subtle dark vignette at top & edges for crisp text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020409]/70 via-[#020409]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020409]/55 via-transparent to-[#020409]/55" />
      </div>

      {/* Hero content positioned above the headlights & grille */}
      <div className="relative z-10 max-w-4xl px-6 -mt-10 md:-mt-16">
        <div className="flex items-center justify-center gap-4 mb-3">
          <span className="h-[2px] w-12 md:w-16 bg-gradient-to-r from-transparent via-[#0A66FF] to-[#3898FF] rounded-full shadow-[0_0_10px_#0A66FF]" />
          <span className="text-lg sm:text-xl md:text-2xl font-medium tracking-wide text-white">
            Welcome to
          </span>
          <span className="h-[2px] w-12 md:w-16 bg-gradient-to-l from-transparent via-[#0A66FF] to-[#3898FF] rounded-full shadow-[0_0_10px_#0A66FF]" />
        </div>

        <h1 className="mb-5 flex justify-center">
          <img
            src={logo}
            alt="AstraX Customs"
            className="w-[260px] sm:w-[340px] md:w-[420px] h-auto object-contain drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] select-none"
          />
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-xl mx-auto mb-8 leading-relaxed">
          Redefining the art of automotive customization
          <br className="hidden sm:inline" />{" "}
          with performance, style and precision.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <Link
            to="/models"
            className="inline-flex items-center justify-center gap-2 bg-[#0A66FF] hover:bg-[#1a75ff] text-white font-semibold text-sm sm:text-base px-7 py-3 rounded-xl shadow-[0_0_24px_rgba(10,102,255,0.45)] transition-all duration-200"
          >
            <span>Explore Models</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

         
        </div>
      </div>
    </div>
  );
}
