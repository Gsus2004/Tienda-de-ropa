import { type Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ 
      type: "ADD_ITEM", 
      payload: { 
        product,
        size: product.sizes?.[0],
        color: product.colors?.[0]
      } 
    });
    
    toast({
      title: "Producto agregado",
      description: `${product.name} se agregó al carrito`,
      duration: 3000,
    });
  };

  return (
    <div 
      className="product-card bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer"
      data-testid={`card-product-${product.id}`}
    >
      <img 
        src={product.image} 
        alt={product.name}
        className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
        data-testid={`img-product-${product.id}`}
      />
      <div className="p-4">
        <h4 
          className="font-medium text-gray-900 mb-1"
          data-testid={`text-product-name-${product.id}`}
        >
          {product.name}
        </h4>
        <p 
          className="text-sm text-gray-600 mb-2"
          data-testid={`text-product-brand-${product.id}`}
        >
          {product.brand}
        </p>
        <div className="flex items-center justify-between">
          <span 
            className="text-lg font-semibold text-fashion-purple"
            data-testid={`text-product-price-${product.id}`}
          >
            ${product.price}
          </span>
          <Button
            onClick={handleAddToCart}
            className="bg-fashion-gold hover:bg-yellow-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors animate-bounce-subtle"
            data-testid={`button-add-cart-${product.id}`}
          >
            <Plus className="w-4 h-4 mr-1" />
            Agregar
          </Button>
        </div>
      </div>
    </div>
  );
}
