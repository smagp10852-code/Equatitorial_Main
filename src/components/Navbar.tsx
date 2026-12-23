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

      setIsScrolled(scrollPosition > 50);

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

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Smooth scrolling
  const scrollToSection = (href: string) => {
    const sectionId = href.replace("#", "");
    const element = document.getElementById(sectionId);

    if (element) {
      const navbarHeight =
        document.getElementById("navbar-main")?.offsetHeight || 88;

      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: Math.max(0, elementPosition - navbarHeight),
        behavior: "smooth",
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
        transition={{
          duration: 0.5,
          ease: "easeOut",
        }}
        className={`w-full transition-colors duration-300 ${
          isScrolled ? "shadow-lg" : ""
        }`}
        style={{
          background: isScrolled
            ? "hsl(192 30% 16% / 0.98)"
            : "hsl(192 30% 18%)",
        }}
      >
        <div
          id="navbar-main"
          className="container mx-auto px-4 flex items-center justify-between"
        >
          {/* ================= LOGO & COMPANY NAME ================= */}

          <button
            type="button"
            onClick={() => scrollToSection("#home")}
            className="group flex items-center gap-3 md:gap-5 lg:gap-6 py-1 shrink-0"
            aria-label="Equatorial IT Services FZ-LLC Home"
          >
            {/* Company Logo */}

            <span className="relative block size-[60px] md:size-[70px] lg:size-[80px] overflow-hidden shrink-0">
              <img
                src={logo}
                alt="Equatorial IT Services FZ-LLC"
                width={1980}
                height={2000}
                className="absolute w-[154%] max-w-none h-auto left-[-25%] top-[-21.5%]"
              />
            </span>

            {/* Company Name */}

            <span className="flex flex-col items-start justify-center text-left gap-1">
              {/* First Line */}

              <span className="font-display text-[20px] sm:text-[23px] md:text-[26px] lg:text-[28px] xl:text-[30px] font-bold text-white leading-[1.1] tracking-wide whitespace-nowrap">
                Equatorial IT
              </span>

              {/* Second Line */}

              <span className="text-[10px] sm:text-[11px] md:text-[13px] lg:text-[14px] xl:text-[15px] font-semibold text-[#FFC107] tracking-[0.18em] leading-tight whitespace-nowrap">
                SERVICES FZ-LLC
              </span>
            </span>
          </button>

          {/* ================= DESKTOP MENU ================= */}

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollToSection(link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-lg px-3 xl:px-5 py-2.5 text-sm xl:text-base font-medium transition-all duration-300 ${
                    isActive
                      ? "text-white bg-[#367D7D]"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.name}
                </button>
              );
            })}

            {/* ================= DESKTOP CTA ================= */}

            <button
              type="button"
              onClick={() => scrollToSection("#contact")}
              className="ml-3 xl:ml-5 px-5 xl:px-6 py-2.5 text-sm xl:text-base font-semibold text-white rounded-lg transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5 hover:shadow-lg whitespace-nowrap"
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
            onClick={() =>
              setIsMobileMenuOpen((previous) => !previous)
            }
            className="lg:hidden p-2.5 text-white rounded-lg hover:bg-white/10 transition-colors duration-300 shrink-0"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isMobileMenuOpen ? "close" : "menu"}
                initial={{
                  opacity: 0,
                  rotate: -90,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  rotate: 90,
                }}
                transition={{
                  duration: 0.2,
                }}
                className="block"
              >
                {isMobileMenuOpen ? (
                  <X size={26} />
                ) : (
                  <Menu size={26} />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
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
                ease: "easeInOut",
              }}
              className="lg:hidden overflow-hidden border-t border-white/10"
              style={{
                background: "hsl(192 30% 16%)",
              }}
            >
              <div className="p-4 flex flex-col gap-2 max-h-[75vh] overflow-y-auto">
                {/* Mobile Navigation Links */}

                {navLinks.map((link, index) => {
                  const sectionId = link.href.replace("#", "");
                  const isActive = activeSection === sectionId;

                  return (
                    <motion.button
                      key={link.href}
                      type="button"
                      initial={{
                        opacity: 0,
                        x: -15,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        duration: 0.2,
                        delay: index * 0.05,
                      }}
                      onClick={() => scrollToSection(link.href)}
                      aria-current={
                        isActive ? "location" : undefined
                      }
                      className={`w-full px-4 py-3 rounded-lg text-left text-base transition-colors duration-200 ${
                        isActive
                          ? "text-white font-semibold bg-[#367D7D]"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {link.name}
                    </motion.button>
                  );
                })}

                {/* ================= MOBILE CTA ================= */}

                <button
                  type="button"
                  onClick={() => scrollToSection("#contact")}
                  className="w-full text-center mt-3 py-3 rounded-lg text-white font-bold text-base transition-all duration-300 hover:brightness-110"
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