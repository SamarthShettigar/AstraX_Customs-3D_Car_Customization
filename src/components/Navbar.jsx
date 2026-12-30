import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/Logo/AstraX_Logo.png";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Models", to: "/models" },
  { label: "Team", to: "/team" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerBg =
    !isHome || scrolled
      ? "bg-[#020409] border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
      : "bg-gradient-to-b from-black/80 via-black/40 to-transparent";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${headerBg}`}>
      <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="AstraX Customs"
            className="h-10 sm:h-12 w-auto object-contain select-none"
          />
        </Link>

        <nav className="hidden md:flex items-center space-x-3 text-[15px] font-medium">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-5 py-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-[#0A66FF] text-white font-semibold shadow-[0_0_20px_rgba(10,102,255,0.45)]"
                    : "text-gray-200 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          className="md:hidden text-white p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#050811]/95 backdrop-blur-md border-t border-white/10 text-white flex flex-col space-y-2 p-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2.5 rounded-xl font-medium ${
                  isActive
                    ? "bg-[#0A66FF] text-white"
                    : "text-gray-200 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
