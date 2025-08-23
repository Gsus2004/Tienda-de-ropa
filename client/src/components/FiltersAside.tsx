import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

interface FiltersAsideProps {
  priceFilters: string[];
  setPriceFilters: (filters: string[]) => void;
  sizeFilters: string[];
  setSizeFilters: (filters: string[]) => void;
  colorFilters: string[];
  setColorFilters: (filters: string[]) => void;
  brandFilters: string[];
  setBrandFilters: (filters: string[]) => void;
}

const priceRanges = [
  { id: "under-50", label: "Menos de $50" },
  { id: "50-100", label: "$50 - $100" },
  { id: "100-200", label: "$100 - $200" },
  { id: "over-200", label: "Más de $200" },
];

const sizes = ["XS", "S", "M", "L", "XL"];
const colors = ["Negro", "Blanco", "Azul", "Rojo", "Verde", "Rosa"];
const brands = ["StyleHub", "TrendWear", "UrbanStyle", "ChicMode"];

export default function FiltersAside({
  priceFilters,
  setPriceFilters,
  sizeFilters,
  setSizeFilters,
  colorFilters,
  setColorFilters,
  brandFilters,
  setBrandFilters,
}: FiltersAsideProps) {
  const handleFilterChange = (
    filterId: string,
    currentFilters: string[],
    setFilters: (filters: string[]) => void
  ) => {
    if (currentFilters.includes(filterId)) {
      setFilters(currentFilters.filter((f) => f !== filterId));
    } else {
      setFilters([...currentFilters, filterId]);
    }
  };

  return (
    <div className="lg:w-64 flex-shrink-0">
      <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
        <h3 className="font-semibold text-lg mb-4 text-fashion-charcoal">Filtros</h3>

        {/* Price Filter */}
        <div className="mb-6">
          <h4 className="font-medium mb-3 text-gray-700">Precio</h4>
          <div className="space-y-2">
            {priceRanges.map((range) => (
              <div key={range.id} className="flex items-center space-x-2">
                <Checkbox
                  id={range.id}
                  checked={priceFilters.includes(range.id)}
                  onCheckedChange={() =>
                    handleFilterChange(range.id, priceFilters, setPriceFilters)
                  }
                  data-testid={`checkbox-price-${range.id}`}
                />
                <label htmlFor={range.id} className="text-sm cursor-pointer">
                  {range.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Size Filter */}
        <div className="mb-6">
          <h4 className="font-medium mb-3 text-gray-700">Talla</h4>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <Button
                key={size}
                variant={sizeFilters.includes(size) ? "default" : "outline"}
                size="sm"
                onClick={() => handleFilterChange(size, sizeFilters, setSizeFilters)}
                className={`px-3 py-1 text-sm transition-colors ${
                  sizeFilters.includes(size)
                    ? "bg-fashion-purple text-white"
                    : "border-gray-300 hover:border-fashion-purple hover:text-fashion-purple"
                }`}
                data-testid={`button-size-${size}`}
              >
                {size}
              </Button>
            ))}
          </div>
        </div>

        {/* Color Filter */}
        <div className="mb-6">
          <h4 className="font-medium mb-3 text-gray-700">Color</h4>
          <div className="space-y-2">
            {colors.map((color) => (
              <div key={color} className="flex items-center space-x-2">
                <Checkbox
                  id={color}
                  checked={colorFilters.includes(color)}
                  onCheckedChange={() =>
                    handleFilterChange(color, colorFilters, setColorFilters)
                  }
                  data-testid={`checkbox-color-${color}`}
                />
                <label htmlFor={color} className="text-sm cursor-pointer">
                  {color}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Filter */}
        <div className="mb-6">
          <h4 className="font-medium mb-3 text-gray-700">Marca</h4>
          <div className="space-y-2">
            {brands.map((brand) => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox
                  id={brand}
                  checked={brandFilters.includes(brand)}
                  onCheckedChange={() =>
                    handleFilterChange(brand, brandFilters, setBrandFilters)
                  }
                  data-testid={`checkbox-brand-${brand}`}
                />
                <label htmlFor={brand} className="text-sm cursor-pointer">
                  {brand}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
