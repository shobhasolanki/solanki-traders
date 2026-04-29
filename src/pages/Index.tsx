import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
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
import hero2 from "@/assets/hero2.jpg";
import hero3 from "@/assets/hero3.jpg";
import catGlassDoor from "@/assets/cat-glass-door.png";
import shopInterior from "@/assets/shop-interior.jpg";

// Components
import Layout from "@/components/Layout";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";

// ==========================================
// OPTIMIZED COUNTER COMPONENT
// Uses Framer Motion directly to avoid React re-render lag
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
// TESTIMONIALS SECTION
// ==========================================
const testimonials = [
  { name: "Ar. Rahul Mehta", role: "Principal Architect", text: "The hydraulic patch fittings are a game changer for our commercial projects." },
  { name: "Suresh Chenoy", role: "Interior Designer", text: "Unmatched finish quality. The Rose Gold series is pure luxury." },
  { name: "Vikram Singh", role: "Contractor", text: "Their delivery speed and technical support make them our preferred partner." }
];

const TestimonialSection = () => (
  <section className="py-24 bg-white overflow-hidden">
    <div className="container mx-auto px-6">
      <h2 className="text-4xl md:text-6xl font-black mb-16 text-center">
        Voices of <span className="text-primary">Trust</span>
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="p-10 rounded-3xl bg-gray-50 border border-gray-100 relative"
          >
            <Quote className="text-primary/10 absolute top-6 right-6" size={60} />
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} size={16} className="fill-primary text-primary" />
              ))}
            </div>
            <p className="text-gray-700 text-lg mb-8 italic">"{t.text}"</p>
            <div>
              <p className="font-black text-black">{t.name}</p>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ==========================================
// BRANDS SECTION (Now with proper SEO & Hover Effects)
// ==========================================
const BrandsSection = () => {
  const brands = [
    { src: algo, name: "Algo" }, { src: boss, name: "Boss" }, { src: cnr, name: "CNR" },
    { src: dorset, name: "Dorset" }, { src: ebco, name: "Ebco" }, { src: enox, name: "Enox" },
    { src: europa, name: "Europa" }, { src: godrej, name: "Godrej" }, { src: hafele, name: "Hafele" },
    { src: hettich, name: "Hettich" }, { src: onyx, name: "Onyx" }, { src: ozone, name: "Ozone" },
    { src: pag, name: "PAG" }, { src: zippo, name: "Zippo" },
  ];

  return (
    <section className="py-24 bg-muted/30 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 text-center"
      >
        <h2 className="font-heading text-3xl font-bold mb-3">Brands We Work With</h2>
        <p className="text-muted-foreground mb-14">Trusted names in hardware excellence</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 items-center">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 flex items-center justify-center shadow-sm 
                         hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group"
            >
              <img
                src={brand.src}
                alt={`${brand.name} Hardware Partners`}
                className="h-14 w-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

// ==========================================
// MAIN INDEX PAGE
// ==========================================
const Index = () => {
  const heroImages = [hero1, hero2, hero3];
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      {/* HERO SECTION */}
<section className="relative h-screen w-full overflow-hidden">

  {/* Background Images */}
  {heroImages.map((img, index) => (
  <motion.img
    key={index}
    src={img}
    alt="Solanki Traders Hardware"
    className="absolute inset-0 w-full h-full object-cover"
    initial={{ opacity: 0, scale: 1.15 }}
    animate={{
      opacity: currentHero === index ? 1 : 0,
      scale: currentHero === index ? 1 : 1.15
    }}
    transition={{ duration: 2 }}
  />
))}

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/55"></div>

  <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/20 blur-[180px] rounded-full"></div>
<div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-400/20 blur-[160px] rounded-full"></div>

  {/* Hero Content */}
  <div className="relative z-10 h-full flex items-center justify-center text-center px-6">

    <div>

      {/* Animated Logo Text */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-8xl font-black text-white tracking-[12px] relative"
      >
        <span className="bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(59,130,246,0.8)]">
          SOLANKI
        </span>
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-2xl md:text-4xl text-blue-400 tracking-[10px] mt-4 font-semibold"
      >
        TRADERS
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-gray-200 mt-8 text-lg max-w-xl mx-auto"
      >
        Premium door handles, architectural hardware and glass fittings
        crafted for modern interiors.
      </motion.p>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-10"
      >
        <Link
          to="/products"
          className="px-10 py-4 rounded-xl text-white font-semibold 
bg-gradient-to-r from-blue-600 to-blue-500 
hover:from-blue-500 hover:to-blue-400
transition-all duration-300 shadow-xl hover:scale-110"
        >
          Explore Products
        </Link>
      </motion.div>

    </div>

  </div>

</section>

      {/* 2. THE GLASS SPOTLIGHT */}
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

      {/* 3. CURATED FINISHES */}
      <section className="py-24 bg-neutral-900 text-white overflow-hidden">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4">Choose Your Finish</h2>
          <p className="text-gray-400">Click a finish to browse products in that aesthetic.</p>
        </div>

        {/* Note: Added 'scrollbar-hide' class assumption here. If you don't have a plugin for it, it will just scroll normally. */}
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

      {/* 4. THE BENTO EXPERIENCE (CATEGORIES) */}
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

      {/* 5. BRANDS */}
      <BrandsSection />

      {/* 6. TESTIMONIALS */}
      <TestimonialSection />

      {/* 7. DYNAMIC TRUST COUNTERS */}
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

      {/* 8. CONTACT */}
      <section className="bg-black py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[150px] rounded-full" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-neutral-900 border border-white/10 rounded-[3rem] p-12 md:p-20 grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-black text-white mb-8">Ready to <span className="text-primary">Upgrade?</span></h2>
              <div className="space-y-8">
                <a href="tel:+918055559501" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Phone className="text-white" />
                  </div>
                  <span className="text-2xl font-bold text-white">+91 8055559501</span>
                </a>
                <a href="https://wa.me/918055559501" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#25D366] transition-colors">
                    <MessageCircle className="text-white" />
                  </div>
                  <span className="text-2xl font-bold text-white">WhatsApp Now</span>
                </a>
              </div>
            </div>
            <div className="relative">
              <img src={shopInterior} alt="Shop Interior" className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000" />
              <div className="absolute -bottom-10 -right-10 bg-primary p-10 rounded-3xl hidden md:block shadow-xl">
                <p className="text-white font-black text-xl italic">"Precision in <br /> every screw."</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;