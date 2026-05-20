import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "Catalog", path: "/catalog" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
  ? "bg-white/90 backdrop-blur-xl border-b border-black/5 py-2 md:py-3"
: "bg-gradient-to-b from-black/60 to-transparent py-2 md:py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">

        {/* Logo */}
        <Link to="/" className="relative z-[110] flex items-center group">
          <motion.img
            whileHover={{ scale: 1.05 }}
            src={logo}
            alt="Logo"
            className="h-10 sm:h-12 md:h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">

          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative text-sm font-bold uppercase tracking-widest transition-all duration-300 group ${
                location.pathname === link.path
                  ? "text-primary"
                  : scrolled
                  ? "text-black hover:text-primary"
                  : "text-white hover:text-primary"
              }`}
            >
              {link.label}

              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  location.pathname === link.path
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}

          {/* GET A QUOTE BUTTON */}
          <Link
            to="/contact"
            className="relative overflow-hidden border border-primary text-primary px-6 py-2.5 rounded-full text-xs font-black transition-all duration-300 hover:text-white group"
          >
            <span className="relative z-10">GET A QUOTE</span>

            <span className="absolute inset-0 bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
          </Link>

        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden relative z-[110] p-2 text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[100] flex flex-col justify-center px-10 md:hidden"
          >
            <div className="flex flex-col gap-8">

              {navLinks.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.path}
                >
                  <Link
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={`text-4xl font-black flex items-center justify-between group ${
                      location.pathname === link.path
                        ? "text-primary"
                        : "text-black"
                    }`}
                  >
                    {link.label}

                    <ArrowRight className="opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                  </Link>
                </motion.div>
              ))}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;