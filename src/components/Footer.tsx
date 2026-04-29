import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-gradient-to-b from-gray-100 to-gray-200 text-gray-800 mt-20 relative border-t">

        <div className="container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Logo & Info */}
          <div>
            <img
              src={logo}
              alt="Solanki Logo"
              className="h-20 mb-4"
            />

            <p className="text-sm text-gray-600 leading-relaxed">
              Premium quality hardware fittings and accessories.
              Trusted products. Genuine brands. Reliable service.
            </p>

            <div className="mt-4 space-y-2 text-sm">
              <p>
                📞 <a href="tel:+918055559501" className="hover:text-blue-700">
                  +91 8055559501
                </a>
              </p>

              <p>
                💬 <a
                  href="https://wa.me/918055559501"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-600"
                >
                  Chat on WhatsApp
                </a>
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-4 mt-6 text-lg">
              
              <a
                href="https://www.instagram.com/solanki_traders_pune?igsh=Y2Y5aDk3cGlxNnUy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow hover:bg-pink-100 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.facebook.com/share/1ArmYbQxbp/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow hover:bg-blue-100 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://wa.me/918055559501"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow hover:bg-green-100 transition"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link to="/" className="hover:text-blue-700">Home</Link></li>
              <li><Link to="/products" className="hover:text-blue-700">Products</Link></li>
              <li><Link to="/about" className="hover:text-blue-700">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-700">Contact</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">
              Product Categories
            </h4>

            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link to="/products">Glass Fittings</Link></li>
              <li><Link to="/products">Door Handles</Link></li>
              <li><Link to="/products">Locks</Link></li>
              <li><Link to="/products">Bathroom Hardware</Link></li>
              <li><Link to="/products">Architectural Hardware</Link></li>
            </ul>
          </div>

          {/* Visit Us */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">
              Visit Us
            </h4>

            <p className="text-sm text-gray-600">
              Ramprasad Chambers, Behind Kirad Hospital, 368/3, 368, Pune-2,
              near Shradha Medical, New Nana Peth, Pune, Maharashtra 411002
            </p>

            <p className="text-sm text-gray-600 mt-4">
              Mon–Sat | 10:00 AM – 8:00 PM
            </p>

            <a
              href="https://share.google/q7gJxJY6q48V6aboF"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm font-medium text-blue-700 hover:underline"
            >
              View on Google Maps
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t text-center py-5 text-sm text-gray-500">
          © {new Date().getFullYear()} Solanki Exclusive Hardware Fitting. All rights reserved.
        </div>

      </footer>

      {/* Scroll To Top Button */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 bg-blue-700 text-white p-3 rounded-full shadow-lg hover:scale-110 transition"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
};

export default Footer;