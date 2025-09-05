import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  const links = [
    { name: "Home", href: "home" },
    { name: "About", href: "about" },
    { name: "Gallery", href: "gallery" },
    { name: "Timeline", href: "timeline" },
    { name: "Favorites", href: "favorites" },
    { name: "Love", href: "love" },
  ];

  // scroll effect background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // update active link
      const sections = links.map((l) => l.href);
      for (let id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActive(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-rose-600 shadow-lg py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="flex justify-between items-center max-w-6xl mx-auto px-6 text-white">
        {/* Logo */}
        <div
          className={`font-bold transition-all duration-300 ${
            scrolled ? "text-xl" : "text-2xl"
          }`}
        >
          For Tammie 💖
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={`#${link.href}`}
              className={`transition-colors ${
                active === link.href
                  ? "text-yellow-300 font-semibold"
                  : "hover:text-pink-200"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Hamburger (mobile) */}
        <div
          className="md:hidden flex flex-col space-y-1 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col mt-2 space-y-2 bg-rose-700 text-white rounded-lg p-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={`#${link.href}`}
              className={`transition-colors ${
                active === link.href
                  ? "text-yellow-300 font-semibold"
                  : "hover:text-pink-200"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
