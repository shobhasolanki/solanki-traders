import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";

const Products = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-black mb-6">Our Catalog</h1>
          <p className="text-xl text-gray-500">
            Browse our complete collection of architectural hardware, crafted for both residential and commercial spaces.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {categories.map((cat) => (
            <motion.div 
              key={cat.slug}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <CategoryCard category={cat} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </Layout>
  );
};

export default Products;