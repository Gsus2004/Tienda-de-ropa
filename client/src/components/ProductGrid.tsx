import { useQuery } from "@tanstack/react-query";
import { type Product } from "@shared/schema";
import ProductCard from "./ProductCard";
import FiltersAside from "./FiltersAside";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductGridProps {
  selectedCategory: string;
}

export default function ProductGrid({ selectedCategory }: ProductGridProps) {
  const [priceFilters, setPriceFilters] = useState<string[]>([]);
  const [sizeFilters, setSizeFilters] = useState<string[]>([]);
  const [colorFilters, setColorFilters] = useState<string[]>([]);
  const [brandFilters, setBrandFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("popular");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Filter products based on category and filters
  const filteredProducts = products.filter((product) => {
    // Category filter
    if (selectedCategory !== "all" && product.category !== selectedCategory) {
      return false;
    }

    // Price filter
    if (priceFilters.length > 0) {
      const price = parseFloat(product.price);
      const passesPrice = priceFilters.some((filter) => {
        switch (filter) {
          case "under-50":
            return price < 50;
          case "50-100":
            return price >= 50 && price <= 100;
          case "100-200":
            return price >= 100 && price <= 200;
          case "over-200":
            return price > 200;
          default:
            return true;
        }
      });
      if (!passesPrice) return false;
    }

    // Size filter
    if (sizeFilters.length > 0) {
      const hasSizes = sizeFilters.some((size) => product.sizes?.includes(size));
      if (!hasSizes) return false;
    }

    // Color filter
    if (colorFilters.length > 0) {
      const hasColors = colorFilters.some((color) => product.colors?.includes(color));
      if (!hasColors) return false;
    }

    // Brand filter
    if (brandFilters.length > 0) {
      if (!brandFilters.includes(product.brand)) return false;
    }

    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return parseFloat(a.price) - parseFloat(b.price);
      case "price-high":
        return parseFloat(b.price) - parseFloat(a.price);
      case "newest":
        return 0; // Could implement date sorting if createdAt field exists
      case "popular":
      default:
        return b.featured ? 1 : -1; // Featured items first
    }
  });

  if (isLoading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-64 flex-shrink-0">
            <Skeleton className="h-96 w-full" />
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-80 w-full" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <FiltersAside
          priceFilters={priceFilters}
          setPriceFilters={setPriceFilters}
          sizeFilters={sizeFilters}
          setSizeFilters={setSizeFilters}
          colorFilters={colorFilters}
          setColorFilters={setColorFilters}
          brandFilters={brandFilters}
          setBrandFilters={setBrandFilters}
        />

        <div className="flex-1">
          {/* Sort Options */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-fashion-charcoal">
              Productos Destacados ({sortedProducts.length})
            </h3>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fashion-purple focus:border-transparent"
              data-testid="select-sort"
            >
              <option value="popular">Más Popular</option>
              <option value="price-low">Precio: Menor a Mayor</option>
              <option value="price-high">Precio: Mayor a Menor</option>
              <option value="newest">Más Nuevo</option>
            </select>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {sortedProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No se encontraron productos con los filtros seleccionados.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
