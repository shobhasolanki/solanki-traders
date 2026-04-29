import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { findCategory, getImages, getSubCategoryImage } from "@/data/categories";

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const category = findCategory(categorySlug || "");

  if (!category) return <Layout><div className="py-20 text-center text-2xl font-bold">Category Not Found</div></Layout>;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="text-sm font-medium mb-8 flex items-center gap-3 flex-wrap bg-gray-50 w-fit px-4 py-2 rounded-full border border-gray-200">
          <Link to="/products" className="text-gray-500 hover:text-black transition-colors">Products</Link>
          <span className="text-gray-300">/</span>
          <span className="text-black">{category.name}</span>
        </nav>

        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="flex items-center gap-4 mb-12"
        >
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-3xl shadow-inner">
            {category.icon}
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-black">{category.name}</h1>
            <p className="text-gray-500 mt-2">Select a subcategory to view designs</p>
          </div>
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
          {category.subCategories.map((sub) => {
            const image = getSubCategoryImage(category.slug, sub.slug);
            return (
              <motion.div 
                key={sub.slug}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 }
                }}
              >
                <Link
                  to={`/products/${category.slug}/${sub.slug}`}
                  className="group block bg-white border border-gray-200 rounded-[2rem] p-6 text-center hover:shadow-2xl hover:border-black transition-all duration-500"
                >
                  <div className="w-full h-40 mb-6 bg-gray-50 rounded-2xl flex items-center justify-center overflow-hidden p-4">
                    {image ? (
                      <img src={image} alt={sub.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <span className="text-4xl opacity-50">{category.icon}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-lg text-black">{sub.name}</h3>
                  <div className="inline-block mt-3 px-3 py-1 bg-gray-100 text-gray-500 text-xs font-bold rounded-full group-hover:bg-black group-hover:text-white transition-colors">
                    {getImages(category.slug, sub.slug).length} Designs
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </Layout>
  );
};

export default CategoryPage;