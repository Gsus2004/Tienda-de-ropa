import { Button } from "@/components/ui/button";

interface CategoryNavigationProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", label: "Todos" },
  { id: "women", label: "Mujeres" },
  { id: "men", label: "Hombres" },
  { id: "kids", label: "Niños" },
  { id: "accessories", label: "Accesorios" },
];

export default function CategoryNavigation({ selectedCategory, onCategoryChange }: CategoryNavigationProps) {
  return (
    <section className="bg-white py-6 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? "filter-active text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              data-testid={`button-category-${category.id}`}
            >
              {category.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
