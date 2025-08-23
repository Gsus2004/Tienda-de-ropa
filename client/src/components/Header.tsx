import { Search, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

interface HeaderProps {
  onCartClick: () => void;
}

export default function Header({ onCartClick }: HeaderProps) {
  const { state } = useCart();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-fashion-purple to-fashion-pink bg-clip-text text-transparent">
              StyleHub
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Buscar productos..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-fashion-purple focus:border-transparent"
                data-testid="input-search"
              />
              <Search className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* Cart and User Buttons */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={onCartClick}
              className="relative p-2 text-gray-600 hover:text-fashion-purple transition-colors"
              data-testid="button-cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {state.count > 0 && (
                <span 
                  className="absolute -top-2 -right-2 bg-fashion-pink text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium"
                  data-testid="text-cart-count"
                >
                  {state.count}
                </span>
              )}
            </button>
            <button 
              className="text-gray-600 hover:text-fashion-purple transition-colors"
              data-testid="button-user"
            >
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
