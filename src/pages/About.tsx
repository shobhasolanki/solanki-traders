import Layout from "@/components/Layout";
import shopInterior from "@/assets/shop-interior.jpg";

import CountUp from "react-countup";
import { motion } from "framer-motion";



const About = () => {
  return (
    <Layout>

      {/* HERO SECTION */}
      <div className="relative h-[350px] md:h-[450px] flex items-center justify-center overflow-hidden">

        <motion.img
          src={shopInterior}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-center text-white"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold">
            About Solanki Traders
          </h1>
          <p className="mt-3 text-lg">
            Trusted Hardware Partner for Quality & Reliability
          </p>
        </motion.div>

      </div>


      <div className="container mx-auto px-4 py-20">

        {/* ABOUT SECTION */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">

          <motion.img
            src={shopInterior}
            initial={{ x: -120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="rounded-xl shadow-xl h-[350px] object-cover w-full"
          />

          <motion.div
            initial={{ x: 120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >

            <h2 className="text-3xl font-heading font-bold mb-5">
              About Solanki Traders
            </h2>

            <p className="text-muted-foreground mb-4">
              Solanki Traders is a trusted name in architectural hardware,
              offering high-quality door handles, locks, glass fittings,
              and premium accessories.
            </p>

            <p className="text-muted-foreground">
              With years of experience serving architects, builders,
              and homeowners, we provide durable and stylish hardware
              solutions that combine functionality with modern design.
            </p>

          </motion.div>

        </div>


        {/* COUNTERS */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-3 gap-6 text-center mb-24"
        >

          <div className="bg-secondary p-8 rounded-xl shadow hover:scale-105 transition">

            <p className="text-4xl font-bold text-primary">
              <CountUp end={10} duration={3} />+
            </p>

            <p className="text-sm mt-2">
              Years Experience
            </p>

          </div>

          <div className="bg-secondary p-8 rounded-xl shadow hover:scale-105 transition">

            <p className="text-4xl font-bold text-primary">
              <CountUp end={5000} duration={3} />+
            </p>

            <p className="text-sm mt-2">
              Products Available
            </p>

          </div>

          <div className="bg-secondary p-8 rounded-xl shadow hover:scale-105 transition">

            <p className="text-4xl font-bold text-primary">
              <CountUp end={2000} duration={3} />+
            </p>

            <p className="text-sm mt-2">
              Happy Customers
            </p>

          </div>

        </motion.div>

{/* MISSION + VISION SECTION */}
<motion.div
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="grid md:grid-cols-2 gap-8 mb-24"
>

  {/* MISSION */}
  <motion.div
    whileHover={{ y: -8 }}
    className="relative overflow-hidden rounded-3xl bg-white border border-[#ece7df] p-10 shadow-xl hover:shadow-2xl transition-all duration-500"
  >

    <div className="absolute top-0 right-0 w-40 h-40 bg-[#b8863b]/10 blur-3xl rounded-full" />

    <div className="relative z-10">

      <div className="w-16 h-16 rounded-2xl bg-[#b8863b]/10 flex items-center justify-center mb-6">
        <span className="text-3xl">🎯</span>
      </div>

      <h2 className="text-3xl font-bold mb-5 text-[#1f1f1f]">
        Our Mission
      </h2>

      <p className="text-[#6b6b6b] leading-relaxed text-lg">
        To provide premium architectural hardware solutions
        that combine durability, functionality, and elegant
        design for modern homes, offices, and commercial spaces.
      </p>

    </div>

  </motion.div>

  {/* VISION */}
  <motion.div
    whileHover={{ y: -8 }}
    className="relative overflow-hidden rounded-3xl bg-[#faf8f5] border border-[#ece7df] p-10 shadow-xl hover:shadow-2xl transition-all duration-500"
  >

    <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#d9c2a3]/20 blur-3xl rounded-full" />

    <div className="relative z-10">

      <div className="w-16 h-16 rounded-2xl bg-[#d9c2a3]/20 flex items-center justify-center mb-6">
        <span className="text-3xl">🚀</span>
      </div>

      <h2 className="text-3xl font-bold mb-5 text-[#1f1f1f]">
        Our Vision
      </h2>

      <p className="text-[#6b6b6b] leading-relaxed text-lg">
        To become one of India’s most trusted architectural
        hardware brands by delivering innovation, premium quality,
        and exceptional customer experience.
      </p>

    </div>

  </motion.div>

</motion.div>


{/* WHY CHOOSE US SECTION */}
<motion.section
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#ffffff] via-[#f8f6f2] to-[#f3efe8] p-10 md:p-16 shadow-2xl border border-[#ece7df]"
>

  {/* Glow Background */}
  <div className="absolute top-0 right-0 w-72 h-72 bg-[#b8863b]/10 blur-[120px] rounded-full" />
  <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#d9c2a3]/20 blur-[120px] rounded-full" />

  <div className="relative z-10">

    {/* Heading */}
    <div className="text-center mb-16">

      <p className="uppercase tracking-[6px] text-[#b8863b] text-sm font-semibold mb-4">
        Why Choose Us
      </p>

      <h2 className="text-4xl md:text-5xl font-black leading-tight text-[#1f1f1f]">
        Trusted By Architects, <br />
        Builders & Homeowners
      </h2>

      <p className="text-[#6b6b6b] max-w-2xl mx-auto mt-6 text-lg">
        We deliver premium architectural hardware solutions
        designed for durability, elegance, and modern interiors.
      </p>

    </div>

    {/* CARDS */}
    <div className="grid md:grid-cols-3 gap-8">

      {/* CARD 1 */}
      <motion.div
        whileHover={{ y: -10 }}
        className="bg-white border border-[#ece7df] rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
      >

        <div className="text-5xl mb-6">🏆</div>

        <h3 className="text-2xl font-bold mb-4 text-[#1f1f1f]">
          Premium Quality
        </h3>

        <p className="text-[#6b6b6b] leading-relaxed">
          High-grade architectural hardware with premium finishes,
          durability, and long-lasting performance.
        </p>

      </motion.div>

      {/* CARD 2 */}
      <motion.div
        whileHover={{ y: -10 }}
        className="bg-white border border-[#ece7df] rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
      >

        <div className="text-5xl mb-6">⚡</div>

        <h3 className="text-2xl font-bold mb-4 text-[#1f1f1f]">
          Modern Designs
        </h3>

        <p className="text-[#6b6b6b] leading-relaxed">
          Stylish and elegant hardware collections crafted
          for luxury interiors and contemporary spaces.
        </p>

      </motion.div>

      {/* CARD 3 */}
      <motion.div
        whileHover={{ y: -10 }}
        className="bg-white border border-[#ece7df] rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
      >

        <div className="text-5xl mb-6">🤝</div>

        <h3 className="text-2xl font-bold mb-4 text-[#1f1f1f]">
          Trusted Service
        </h3>

        <p className="text-[#6b6b6b] leading-relaxed">
          Dedicated support, reliable product availability,
          and customer satisfaction you can depend on.
        </p>

      </motion.div>

    </div>

  </div>

</motion.section>



    

      </div>

    </Layout>
  );
};

export default About;