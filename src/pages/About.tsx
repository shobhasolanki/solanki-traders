import Layout from "@/components/Layout";
import shopInterior from "@/assets/shop-interior.jpg";
import navin from "@/assets/navin.jpg";
import shravan from "@/assets/shravan.jpg";
import nitesh from "@/assets/nitesh.jpg";
import shobha from "@/assets/shobha.jpg";
import CountUp from "react-countup";
import { motion } from "framer-motion";

const teamMembers = [
  { name: "Navin Solanki", role: "Founder", image: navin },
  { name: "Shravan Bhati", role: "Operations Head", image: shravan },
  { name: "Nitesh Solanki", role: "Marketing", image: nitesh },
  { name: "Shobha Solanki", role: "Sales", image: shobha },
];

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


        {/* TEAM SECTION */}
        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-heading text-3xl font-bold text-center mb-14"
        >
          Meet Our Team
        </motion.h2>


        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">

          {teamMembers.map((member) => (

            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border rounded-xl overflow-hidden text-center shadow-lg"
            >

              <img
                src={member.image}
                className="w-full h-48 object-cover"
              />

              <div className="p-5">

                <h3 className="font-semibold text-lg">
                  {member.name}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {member.role}
                </p>

              </div>

            </motion.div>

          ))}

        </div>


        {/* EXTRA SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28 bg-secondary rounded-xl p-12 text-center"
        >

          <h2 className="text-3xl font-heading font-bold mb-4">
            Why Choose Us
          </h2>

          <p className="max-w-3xl mx-auto text-muted-foreground">
            We provide high-quality architectural hardware with a focus
            on durability, design, and customer satisfaction. Our goal
            is to support architects, builders and homeowners with the
            best hardware solutions available in the market.
          </p>

        </motion.div>

      </div>

    </Layout>
  );
};

export default About;