import { motion, AnimatePresence, useMotionValue, useTransform, animate, useAnimationControls, useDragControls } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { 
  Star, Focus, Layers, Sparkles, Quote, Phone, MessageCircle, ArrowRight 
} from "lucide-react";

// Assets
import algo from "@/assets/brands/algo.png";
import boss from "@/assets/brands/boss.png";
import cnr from "@/assets/brands/cnr.jpg";
import dorset from "@/assets/brands/dorset.png";
import ebco from "@/assets/brands/ebco.jpg";
import enox from "@/assets/brands/enox.jpg";
import europa from "@/assets/brands/europa.png";
import godrej from "@/assets/brands/godrej.png";
import hafele from "@/assets/brands/hafele.png";
import hettich from "@/assets/brands/hettich.png";
import onyx from "@/assets/brands/onyx.png";
import ozone from "@/assets/brands/ozone.png";
import pag from "@/assets/brands/pag.png";
import zippo from "@/assets/brands/zippo.png";
import hero1 from "@/assets/hero1.png";
import hero2 from "@/assets/hero2.png";
import hero3 from "@/assets/hero3.jpg";
import catGlassDoor from "@/assets/cat-glass-door.png";
import shopInterior from "@/assets/shop-interior.jpg";

// Components
import Layout from "@/components/Layout";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";

// ==========================================
// OPTIMIZED COUNTER COMPONENT
// ==========================================
const Counter = ({ end }: { end: number }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, end, { duration: 2, ease: "easeOut" });
    return animation.stop;
  }, [end, count]);

  return <motion.span>{rounded}</motion.span>;
};

// ==========================================
// TESTIMONIALS DATA (kept unchanged)
// ==========================================
const testimonials = [
  { name: "Ar. Rahul Mehta", role: "Principal Architect", text: "The hydraulic patch fittings are a game changer for our commercial projects.", rating: 5 },
  { name: "Suresh Chenoy", role: "Interior Designer", text: "Unmatched finish quality. The Rose Gold series is pure luxury.", rating: 5 },
  { name: "Vikram Singh", role: "Contractor", text: "Their delivery speed and technical support make them our preferred partner.", rating: 5 }
];

// ==========================================
// 1. BRANDS SECTION – Infinite Marquee (UPDATED)
// ==========================================
const BrandsSection = () => {
  const brands = [
    { src: algo, name: "Algo" }, { src: boss, name: "Boss" }, { src: cnr, name: "CNR" },
    { src: dorset, name: "Dorset" }, { src: ebco, name: "Ebco" }, { src: enox, name: "Enox" },
    { src: europa, name: "Europa" }, { src: godrej, name: "Godrej" }, { src: hafele, name: "Hafele" },
    { src: hettich, name: "Hettich" }, { src: onyx, name: "Onyx" }, { src: ozone, name: "Ozone" },
    { src: pag, name: "PAG" }, { src: zippo, name: "Zippo" },
  ];
  const allBrands = [...brands, ...brands];
  const controls = useAnimationControls();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const startAnimation = async () => {
      await controls.start({
        x: ["0%", "-50%"],
        transition: { duration: 30, ease: "linear", repeat: Infinity }
      });
    };
    startAnimation();
  }, [controls]);

  const pauseAnimation = () => controls.stop();
  const resumeAnimation = () => controls.start({
    x: ["0%", "-50%"],
    transition: { duration: 30, ease: "linear", repeat: Infinity }
  });

  return (
    <section className="py-24 bg-muted/30 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-muted/30 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-muted/30 to-transparent z-10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 text-center mb-12"
      >
        <h2 className="font-heading text-3xl font-bold mb-3">Brands We Work With</h2>
        <p className="text-muted-foreground">Trusted names in hardware excellence</p>
      </motion.div>

      <div className="relative w-full overflow-hidden" ref={containerRef}>
        <motion.div
          className="flex gap-8 px-4"
          animate={controls}
          onHoverStart={pauseAnimation}
          onHoverEnd={resumeAnimation}
          style={{ width: "fit-content" }}
        >
          {allBrands.map((brand, idx) => (
            <motion.div
              key={`${brand.name}-${idx}`}
              whileHover={{ scale: 1.05 }}
              className="group relative"
            >
              <div className="bg-white rounded-3xl p-6 h-28 w-44 flex items-center justify-center shadow-md border border-gray-100 hover:shadow-2xl transition-all duration-300">
  <img
    src={brand.src}
    alt={brand.name}
    className="max-h-14 w-auto object-contain transition-all duration-300 hover:scale-110"
  />
</div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-2xl" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ==========================================
// 2. TESTIMONIAL SECTION – Premium Carousel (UPDATED)
// ==========================================
const TestimonialSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const autoSlideRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const dragControls = useDragControls();

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const startAutoSlide = () => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    autoSlideRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  useEffect(() => {
    startAutoSlide();
    return () => {
      if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    };
  }, []);

  const handleDragEnd = (_e: any, info: any) => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    if (info.offset.x < -50) {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    } else if (info.offset.x > 50) {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
    startAutoSlide();
  };

  const getVisibleIndices = () => {
    const total = testimonials.length;
    if (visibleCount === 3) {
      return [(currentIndex - 1 + total) % total, currentIndex, (currentIndex + 1) % total];
    } else if (visibleCount === 2) {
      return [currentIndex, (currentIndex + 1) % total];
    } else {
      return [currentIndex];
    }
  };

  const visibleIndices = getVisibleIndices();

  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 animate-pulse" />
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-center">
          Voices of <span className="text-primary">Trust</span>
        </h2>

        <motion.div
          drag="x"
          dragControls={dragControls}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
          className="flex justify-center items-center gap-6 cursor-grab active:cursor-grabbing"
        >
          <div className={`flex justify-center items-center gap-6 transition-all ${
            visibleCount === 3 ? "max-w-6xl" : visibleCount === 2 ? "max-w-4xl" : "max-w-md"
          } mx-auto`}>
            {visibleIndices.map((idx, pos) => {
              const isActive = visibleCount === 3 ? idx === currentIndex : pos === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: isActive ? 1 : 0.85,
                    filter: isActive ? "blur(0px)" : "blur(2px)",
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  whileHover={{ y: -8, scale: isActive ? 1.02 : 0.87 }}
                  className={`relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl transition-all duration-300 ${
                    isActive ? "shadow-primary/20 ring-1 ring-primary/30" : "opacity-70"
                  }`}
                  style={{ flex: visibleCount !== 1 ? "1" : "auto", minWidth: "280px" }}
                >
                  <div className="absolute top-6 right-6 text-primary/20">
                    <Quote size={48} className="drop-shadow-glow" />
                  </div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[idx].rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg mb-8 italic leading-relaxed">
                    "{testimonials[idx].text}"
                  </p>
                  <div>
                    <p className="font-black text-black text-xl">{testimonials[idx].name}</p>
                    <p className="text-sm text-gray-500 mt-1">{testimonials[idx].role}</p>
                  </div>
                  <motion.div
                    className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (autoSlideRef.current) clearInterval(autoSlideRef.current);
                setCurrentIndex(i);
                startAutoSlide();
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentIndex ? "w-8 bg-primary" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
//// ==========================================
// 3. CONTACT SECTION – ULTRA PREMIUM VERSION
// ==========================================

const ContactSection = () => {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#f8fafc] to-white overflow-hidden">

      {/* Soft Background Glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-100 blur-[140px] rounded-full opacity-50" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-sky-100 blur-[120px] rounded-full opacity-50" />

      <div className="container mx-auto px-6 relative z-10">

        <div className="relative overflow-hidden bg-white border border-gray-200 rounded-[40px] p-8 md:p-14 xl:p-16 shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

          {/* subtle overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 to-transparent pointer-events-none" />

          <div className="grid lg:grid-cols-2 gap-14 items-center relative z-10">

            {/* LEFT CONTENT */}
            <div>

              {/* Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-100 bg-blue-50 text-blue-700 text-sm font-semibold tracking-wide mb-6">
                Premium Hardware Solutions
              </div>

              {/* Heading */}
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 leading-tight mb-6">
                Build Spaces <br />
                That Feel <span className="text-blue-600">Premium.</span>
              </h2>

              {/* Description */}
              <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
                Explore premium architectural hardware crafted for
                luxury homes, offices and modern commercial spaces.
                From glass fittings to premium door hardware —
                we bring elegance with durability.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">

                {/* Call Button */}
                <a
                  href="tel:+918055559501"
                  className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-2xl font-bold transition-all duration-300 shadow-lg hover:scale-105"
                >
                  <Phone size={20} />
                  Call Now
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/918055559501"
                  className="flex items-center justify-center gap-3 border border-gray-200 hover:border-green-500 bg-white text-gray-800 px-7 py-4 rounded-2xl font-bold transition-all duration-300 hover:shadow-lg"
                >
                  <MessageCircle size={20} />
                  WhatsApp
                </a>

              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-10 mt-14">

                <div>
                  <h3 className="text-3xl font-black text-gray-900">
                    5000+
                  </h3>

                  <p className="text-gray-500 text-sm uppercase tracking-widest">
                    Products
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-black text-gray-900">
                    10+
                  </h3>

                  <p className="text-gray-500 text-sm uppercase tracking-widest">
                    Years Experience
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-black text-gray-900">
                    2000+
                  </h3>

                  <p className="text-gray-500 text-sm uppercase tracking-widest">
                    Clients
                  </p>
                </div>

              </div>

            </div>

            {/* RIGHT IMAGE */}
            <div className="relative group pb-12 md:pb-0">

              {/* Glow */}
              <div className="absolute -inset-4 bg-blue-100 blur-3xl rounded-[40px] opacity-70" />

              {/* Image Box */}
              <div className="relative rounded-[28px] overflow-hidden border border-gray-200 shadow-2xl bg-white">

                <img
                  src={shopInterior}
                  alt="Luxury hardware showroom"
                  className="w-full h-[260px] sm:h-[340px] lg:h-[500px] object-cover object-center transition-transform duration-[4000ms] group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              </div>

              {/* Floating Card */}
              <div
                className="
absolute
left-1/2
-bottom-8
-translate-x-1/2
md:left-6
md:translate-x-0
md:bottom-6
bg-white/95
backdrop-blur-xl
border
border-gray-200
rounded-2xl
px-5
py-4
shadow-2xl
w-[90%]
md:w-auto
"
              >

                <p className="text-blue-600 text-xs uppercase tracking-[3px] font-bold">
                  SOLANKI TRADERS
                </p>

                <h4 className="text-gray-900 text-lg md:text-xl font-black mt-1">
                  Premium Hardware Studio
                </h4>

                <p className="text-gray-600 text-sm mt-1">
                  Architectural fittings & luxury solutions
                </p>

              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// MAIN INDEX PAGE (All sections preserved)
// ==========================================
const Index = () => {
  const heroImages = [hero1, hero2, hero3];
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <Layout>
      {/* HERO SECTION - unchanged */}
      <section className="relative min-h-screen overflow-hidden bg-[#050816]">
        <motion.img
          src={hero1}
          alt="Premium Hardware"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8 }}
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute top-[-120px] left-[-120px] w-[450px] h-[450px] bg-blue-500/20 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-cyan-400/10 blur-[150px] rounded-full" />

        <div className="relative z-10 container mx-auto px-6 min-h-screen flex items-center pt-28 md:pt-0">
          <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-[1.1]"
              >
                Premium <span className="text-blue-400">Architectural</span><br />
                Hardware Solutions
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-gray-300 text-lg mt-8 max-w-xl leading-relaxed"
              >
                Discover premium door locks, glass fittings, handles,
                mortise systems and architectural hardware crafted
                for elegant interiors and modern spaces.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex flex-col sm:flex-row gap-4 mt-10"
              >
                <Link
                  to="/products"
                  className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all duration-300 shadow-2xl hover:scale-105"
                >
                  Explore Products
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 rounded-xl border border-white/20 hover:border-blue-400 text-white transition-all duration-300 backdrop-blur-sm"
                >
                  Contact Us
                </Link>
              </motion.div>

              <div className="flex gap-10 mt-14 flex-wrap">
                <div>
                  <h3 className="text-4xl font-black text-white">5000+</h3>
                  <p className="text-gray-400 text-sm">Products</p>
                </div>
                <div>
                  <h3 className="text-4xl font-black text-white">10+</h3>
                  <p className="text-gray-400 text-sm">Years Experience</p>
                </div>
                <div>
                  <h3 className="text-4xl font-black text-white">2000+</h3>
                  <p className="text-gray-400 text-sm">Clients</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-[40px] overflow-hidden border border-white/10 backdrop-blur-xl">
                <img
                  src={hero2}
                  alt="Door Hardware"
                  className="w-full h-[650px] object-cover hover:scale-105 transition-transform duration-[4000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -bottom-8 -left-8 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl"
              >
                <p className="text-blue-400 text-sm uppercase tracking-widest font-bold">
                  Featured Collection
                </p>
                <h4 className="text-white text-2xl font-black mt-2">
                  Mortise & Door Locks
                </h4>
                <p className="text-gray-400 mt-2 text-sm">
                  Matte Black • Antique • SS Finish
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. THE GLASS SPOTLIGHT - unchanged */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 blur-3xl rounded-full animate-pulse" />
              <img src={catGlassDoor} alt="Premium Glass Fittings" className="relative z-10 w-full rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700" />
            </motion.div>
            
            <div>
              <h2 className="text-5xl font-black mb-6 leading-tight">Mastering <span className="text-primary">Glass</span> Technology.</h2>
              <p className="text-gray-600 text-lg mb-8">From heavy-duty hydraulic patches to minimalist spider fittings, our glass solutions are engineered for safety and aesthetic perfection.</p>
              <ul className="space-y-4 mb-10">
                {[
                  { icon: Focus, text: "Precision Engineering" },
                  { icon: Layers, text: "High-Grade SS 304/316" },
                  { icon: Sparkles, text: "Premium Aesthetic Finishes" }
                ].map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ x: 20, opacity: 0 }} 
                    whileInView={{ x: 0, opacity: 1 }} 
                    transition={{ delay: i * 0.2 }}
                    className="flex items-center gap-3 font-bold text-gray-800"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg text-primary"><item.icon size={20}/></div>
                    {item.text}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CURATED FINISHES - unchanged */}
      <section className="py-24 bg-neutral-900 text-white overflow-hidden">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4">Choose Your Finish</h2>
          <p className="text-gray-400">Click a finish to browse products in that aesthetic.</p>
        </div>

        <div className="flex flex-nowrap md:grid md:grid-cols-4 gap-6 px-6 overflow-x-auto pb-10 scrollbar-hide">
          {[
            { name: "S.S. MATTE", color: "from-gray-300 to-gray-500", filter: "ss-matte", icon: "🛡️" },
            { name: "MATTE BLACK", color: "from-neutral-800 to-black", filter: "matte-black", icon: "🌑" },
            { name: "ROSE GOLD", color: "from-rose-300 to-rose-500", filter: "rose-gold", icon: "✨" },
            { name: "PVD GOLD", color: "from-yellow-400 to-amber-600", filter: "gold", icon: "👑" },
          ].map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ y: -15, scale: 1.05 }}
              className="min-w-[280px] group"
            >
              <Link to={`/products?finish=${item.filter}`}>
                <div className={`h-80 rounded-[2rem] bg-gradient-to-br ${item.color} p-8 flex flex-col justify-between border border-white/10 shadow-2xl relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 p-10 opacity-10 text-9xl group-hover:scale-150 transition-transform duration-700">{item.icon}</div>
                  <div className="relative z-10 bg-white/20 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center">
                    <ArrowRight className="group-hover:rotate-[-45deg] transition-transform" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-3xl font-black leading-none">{item.name}</h3>
                    <p className="text-sm font-bold opacity-60 mt-2 tracking-widest uppercase">Select Aesthetic</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. THE BENTO EXPERIENCE (CATEGORIES) - unchanged */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black">Our Collections</h2>
            <div className="w-24 h-2 bg-primary mx-auto mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.slice(0, 8).map((cat, i) => (
              <motion.div 
                key={cat.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={i === 0 || i === 3 ? "md:col-span-2 md:row-span-2" : ""}
              >
                <CategoryCard category={cat} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BRANDS SECTION - UPDATED */}
      <BrandsSection />

      {/* 6. TESTIMONIALS SECTION - UPDATED */}
      <TestimonialSection />

      {/* 7. DYNAMIC TRUST COUNTERS - unchanged */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { label: "Products in Catalog", end: 5000 },
              { label: "Years of Excellence", end: 10 },
              { label: "Satisfied Clients", end: 2000 }
            ].map((stat, i) => (
              <div key={i}>
                <h3 className="text-7xl font-black mb-2"><Counter end={stat.end} />+</h3>
                <p className="text-white/70 font-bold uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION - UPDATED */}
      <ContactSection />
    </Layout>
  );
};

export default Index;