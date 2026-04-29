import { useParams, Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; // ADDED THIS
import Layout from "@/components/Layout";
import { findCategory, findSubCategory, getWhatsAppLink, getImages } from "@/data/categories";

const SubCategoryPage = () => {
  const { categorySlug, subCategorySlug } = useParams();
  const [searchParams] = useSearchParams();
const finishFilter = searchParams.get("finish");
  const [selectedImage, setSelectedImage] = useState<any | null>(null);
  const [selectedFinish, setSelectedFinish] = useState("");
const [selectedSize, setSelectedSize] = useState("");

const [searchTerm, setSearchTerm] = useState("");
const [sortOption, setSortOption] = useState("default");

  const category = findCategory(categorySlug || "");
  const subCategory = findSubCategory(categorySlug || "", subCategorySlug || "");

  if (!category || !subCategory) return <Layout><div className="py-20 text-center">Not Found</div></Layout>;

  const allImages = getImages(category.slug, subCategory.slug);

let images = finishFilter
  ? allImages.filter((img) =>
      img.finish?.toLowerCase().includes(finishFilter.toLowerCase())
    )
  : allImages;

// SEARCH FILTER
images = images.filter((img) =>
  img.name.toLowerCase().includes(searchTerm.toLowerCase())
);

// SORTING
if (sortOption === "name-asc") {
  images = [...images].sort((a, b) => a.name.localeCompare(b.name));
}

if (sortOption === "name-desc") {
  images = [...images].sort((a, b) => b.name.localeCompare(a.name));
}
  const finishOptions = subCategory.finishes || category.finishes || [];
  const sizeOptions = subCategory.sizes || category.sizes || [];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Breadcrumb - Cleaned up styling */}
        <nav className="text-sm font-medium mb-8 flex items-center gap-3 flex-wrap bg-gray-50 w-fit px-4 py-2 rounded-full border border-gray-200">
          <Link to="/products" className="text-gray-500 hover:text-black transition-colors">Products</Link>
          <span className="text-gray-300">/</span>
          <Link to={`/products/${category.slug}`} className="text-gray-500 hover:text-black transition-colors">{category.name}</Link>
          <span className="text-gray-300">/</span>
          <span className="text-black">{subCategory.name}</span>
        </nav>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl md:text-5xl font-black mb-3">{subCategory.name}</h1>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl">
            <div className="flex flex-col md:flex-row gap-4 mb-10">

  {/* SEARCH BAR */}
  <input
    type="text"
    placeholder="Search products..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="flex-1 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-black"
  />

  {/* SORT DROPDOWN */}
  <select
    value={sortOption}
    onChange={(e) => setSortOption(e.target.value)}
    className="border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-black cursor-pointer"
  >
    <option value="default">Sort</option>
    <option value="name-asc">Name A → Z</option>
    <option value="name-desc">Name Z → A</option>
  </select>

</div>
            
            Browse premium designs and technical specifications from our {subCategory.name} collection.</p>
        </motion.div>

        {/* Animated Product Grid */}
        {images.length > 0 ? (
          <motion.div 
            initial="hidden" animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {images.map((img, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="bg-white border border-gray-100 rounded-3xl p-4 hover:shadow-2xl transition-all duration-500 flex flex-col group cursor-pointer"
                onClick={() => {
  setSelectedImage(img);
  setSelectedFinish("");
  setSelectedSize("");
}}
              >
                <div className="h-64 bg-gray-50 rounded-2xl flex items-center justify-center overflow-hidden mb-6 relative">
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                  <motion.img 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    src={img.image} 
                    alt={img.name} 
                    className="w-full h-full object-contain p-6 mix-blend-multiply relative z-0" 
                  />
                </div>
                <div className="px-2 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg mb-1 truncate">{img.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">{finishOptions.length} Finishes Available</p>
                  <button className="mt-auto w-full bg-black text-white py-3 rounded-xl font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-32 bg-gray-50 rounded-3xl border border-dashed border-gray-300">
            <p className="text-xl text-gray-500 font-medium">New designs coming soon.</p>
          </div>
        )}
      </div>

      {/* HIGH-END ANIMATED MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
              className="bg-white rounded-[2rem] max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-black hover:text-white transition-colors z-10"
              >
                ✕
              </button>

              <div className="grid md:grid-cols-2 min-h-[500px]">
                {/* Left side: Image (Sticky) */}
                <div className="bg-gray-50 p-10 flex items-center justify-center relative">
                  <img src={selectedImage.image} alt={selectedImage.name} className="w-full h-auto max-h-[500px] object-contain mix-blend-multiply drop-shadow-2xl" />
                </div>

                {/* Right side: Details */}
                <div className="p-10 flex flex-col justify-center">
                  <div className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-widest rounded-full mb-4 w-fit">
                    {subCategory.name}
                  </div>
                  
                  <h2 className="text-4xl font-black mb-2 leading-tight">
  {selectedImage.name}
</h2>

<p className="text-xs bg-gray-100 inline-block px-3 py-1 rounded-full mb-6">
  Product Code: {selectedImage.code}
</p>

                  {/* Specifications from your original code */}
                  {(subCategory?.specifications || category?.specifications) && (
                    <div className="mb-8">
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Key Features</h4>
                      <ul className="space-y-2">
                        {(subCategory.specifications || category.specifications).map((spec, i) => (
                          <li key={i} className="flex items-start text-gray-600 text-sm">
                            <span className="text-primary mr-2 mt-1">•</span> {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Availability Section */}

<div className="mb-8 border-t border-gray-200 pt-6">
  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
    Availability
  </h4>

  <div className="space-y-2 text-sm text-gray-600">

    <p>
      <span className="font-semibold text-black">Customization:</span> Available
    </p>

    <p>
      <span className="font-semibold text-black">Finishes:</span> Multiple Finishes Available
    </p>

    <p>
      <span className="font-semibold text-black">Sizes:</span> Custom Sizes Available
    </p>

  </div>
</div>

                  {/* Options (Finishes & Sizes) */}
                  <div className="grid grid-cols-2 gap-6 mb-10">
                    {finishOptions.length > 0 && (
  <div>
    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
      Finishes
    </h4>

    <div className="flex items-center gap-4 flex-wrap">

      {finishOptions.map((finish, i) => {

        const finishColor =
          finish.toLowerCase().includes("black") ? "#111" :
          finish.toLowerCase().includes("gold") ? "#d4af37" :
          finish.toLowerCase().includes("rose") ? "#f4c2c2" :
          finish.toLowerCase().includes("matte") ? "#c9c9c9" :
          "#ccc";

        return (
          <button
            key={i}
            title={finish}
            onClick={() => setSelectedFinish(finish)}
            className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center
              ${selectedFinish === finish ? "border-black scale-110" : "border-gray-300"}
            `}
            style={{ backgroundColor: finishColor }}
          />
        );
      })}

      {/* Show selected finish name */}
      {selectedFinish && (
        <span className="text-sm font-medium text-gray-600 ml-2">
          {selectedFinish}
        </span>
      )}

    </div>
  </div>
)}

                    {sizeOptions.length > 0 && (
                      <div>
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Sizes</h4>
                        <select
  onChange={(e) => setSelectedSize(e.target.value)}
  className="w-full border border-gray-200 rounded-lg p-3 text-sm font-medium focus:outline-none focus:border-black cursor-pointer"
>
                          <option value="">Select Size</option>
                          {sizeOptions.map((size, i) => <option key={i}>{size}</option>)}
                        </select>
                      </div>
                    )}
                  </div>

                  <a 
                    href={getWhatsAppLink(
`Hello,
I want details for:

Product: ${selectedImage.name}
Category: ${subCategory.name}
Finish: ${selectedFinish || "Not selected"}
Size: ${selectedSize || "Not selected"}
`
)}
                    target="_blank" rel="noopener noreferrer"
                    className="w-full bg-[#25D366] text-white text-center py-4 rounded-xl font-bold text-lg hover:bg-[#1ebd59] hover:shadow-lg hover:-translate-y-1 transition-all flex items-center justify-center gap-2 mt-auto"
                  >
                     Request Quote on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default SubCategoryPage;