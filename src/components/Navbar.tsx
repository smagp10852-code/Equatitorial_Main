import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../assets/images/eqalogo.png";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      // Navbar background on scroll
      setIsScrolled(scrollPosition > 50);

      // Detect active section
      const sections = navLinks
        .map((link) => link.href.replace("#", ""))
        .reverse();

      for (const section of sections) {
        const element = document.getElementById(section);

        if (element && scrollPosition >= element.offsetTop - 180) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Run once on page load
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Smooth scroll
  const scrollToSection = (href: string) => {
    const sectionId = href.replace("#", "");
    const element = document.getElementById(sectionId);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* ================= NAVBAR ================= */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`w-full transition-all duration-300 ${
          isScrolled ? "shadow-lg" : ""
        }`}
        style={{
          background: isScrolled
            ? "hsl(192 30% 16% / 0.98)"
            : "hsl(192 30% 18%)",
        }}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* ================= LOGO ================= */}

          <button
            type="button"
            onClick={() => scrollToSection("#home")}
            className="flex items-center gap-2 md:gap-3 py-1"
            aria-label="Equatorial IT Services Home"
          >
            {/* Logo */}
            <span className="relative block size-[60px] md:size-[70px] lg:size-[80px] overflow-hidden shrink-0">
              <img
                src={logo}
                alt="Equatorial IT Services"
                width={1980}
                height={2000}
                className="absolute w-[154%] max-w-none h-auto left-[-25%] top-[-21.5%]"
              />
            </span>

            {/* Company Name */}
            <div className="flex flex-col items-start text-left leading-tight">
              <span className="font-display text-xl md:text-2xl lg:text-[28px] font-bold text-white tracking-wide">
                Equatorial
              </span>

              <span className="text-xs md:text-sm lg:text-base font-semibold text-[#FFC107] uppercase tracking-[0.22em]">
                IT Services
              </span>
            </div>
          </button>

          {/* ================= DESKTOP MENU ================= */}
          <div className="hidden lg:flex items-center">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollToSection(link.href)}
                  className={`rounded-lg px-4 xl:px-5 py-2.5 text-sm xl:text-base font-medium transition-all duration-300 ${
                    isActive ? "text-white" : "text-white/70 hover:text-white"
                  }`}
                  style={{
                    background: isActive ? "hsl(180 40% 35%)" : "transparent",
                  }}
                >
                  {link.name}
                </button>
              );
            })}

            {/* ================= DESKTOP CTA ================= */}
            <button
              type="button"
              onClick={() => scrollToSection("#contact")}
              className="ml-4 px-5 xl:px-6 py-2.5 text-sm xl:text-base font-semibold text-white rounded-lg transition-all duration-300 hover:brightness-110"
              style={{
                background:
                  "linear-gradient(135deg, hsl(25 85% 55%) 0%, hsl(20 80% 50%) 100%)",
              }}
            >
              Get In Touch
            </button>
          </div>

          {/* ================= MOBILE MENU BUTTON ================= */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((previous) => !previous)}
            className="lg:hidden p-3 text-white focus:outline-none"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.25,
              }}
              className="lg:hidden overflow-hidden"
              style={{
                background: "hsl(192 30% 16%)",
              }}
            >
              <div className="p-4 flex flex-col gap-1">
                {/* Mobile Links */}
                {navLinks.map((link) => {
                  const sectionId = link.href.replace("#", "");
                  const isActive = activeSection === sectionId;

                  return (
                    <button
                      key={link.href}
                      type="button"
                      onClick={() => scrollToSection(link.href)}
                      className={`w-full px-4 py-3 rounded-md text-left text-base transition-all duration-200 ${
                        isActive
                          ? "text-white font-medium"
                          : "text-white/70 hover:text-white"
                      }`}
                      style={{
                        background: isActive
                          ? "hsl(180 40% 35%)"
                          : "transparent",
                      }}
                    >
                      {link.name}
                    </button>
                  );
                })}

                {/* Mobile CTA */}
                <button
                  type="button"
                  onClick={() => scrollToSection("#contact")}
                  className="w-full text-center mt-3 py-3 rounded-md text-white font-bold text-base transition-all duration-300 hover:brightness-110"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(25 85% 55%) 0%, hsl(20 80% 50%) 100%)",
                  }}
                >
                  Get In Touch
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
};

export default Navbar;
