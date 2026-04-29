import { Link } from "react-router-dom";
import type { Category } from "@/data/categories";

const CategoryCard = ({ category }: { category: Category }) => (
  <Link
    to={`/products/${category.slug}`}
    className="group block bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-border"
  >
    <div className="aspect-[4/3] flex items-center justify-center bg-gray-50">
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
    </div>

    <div className="p-4 text-center">
      <span className="text-2xl mb-1 block">{category.icon}</span>
      <h3 className="font-heading font-semibold text-card-foreground">
        {category.name}
      </h3>
      <p className="text-xs text-muted-foreground mt-1">
        {category.subCategories.length} collections
      </p>
    </div>
  </Link>
);

export default CategoryCard;