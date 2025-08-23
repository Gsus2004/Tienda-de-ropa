import { createContext, useContext, useReducer, ReactNode } from "react";
import { type CartItem, type Product } from "@shared/schema";

interface CartState {
  items: CartItem[];
  total: number;
  count: number;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: { product: Product; size?: string; color?: string } }
  | { type: "REMOVE_ITEM"; payload: { productId: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; quantity: number } }
  | { type: "CLEAR_CART" };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, size, color } = action.payload;
      const existingItemIndex = state.items.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.selectedSize === size && 
          item.selectedColor === color
      );

      if (existingItemIndex > -1) {
        const newItems = [...state.items];
        newItems[existingItemIndex].quantity += 1;
        return {
          ...state,
          items: newItems,
          count: state.count + 1,
          total: state.total + parseFloat(product.price),
        };
      } else {
        const newItem: CartItem = {
          product,
          quantity: 1,
          selectedSize: size,
          selectedColor: color,
        };
        return {
          ...state,
          items: [...state.items, newItem],
          count: state.count + 1,
          total: state.total + parseFloat(product.price),
        };
      }
    }

    case "REMOVE_ITEM": {
      const { productId } = action.payload;
      const itemToRemove = state.items.find((item) => item.product.id === productId);
      if (!itemToRemove) return state;

      const newItems = state.items.filter((item) => item.product.id !== productId);
      return {
        ...state,
        items: newItems,
        count: state.count - itemToRemove.quantity,
        total: state.total - (parseFloat(itemToRemove.product.price) * itemToRemove.quantity),
      };
    }

    case "UPDATE_QUANTITY": {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        return cartReducer(state, { type: "REMOVE_ITEM", payload: { productId } });
      }

      const itemIndex = state.items.findIndex((item) => item.product.id === productId);
      if (itemIndex === -1) return state;

      const item = state.items[itemIndex];
      const quantityDiff = quantity - item.quantity;
      const newItems = [...state.items];
      newItems[itemIndex] = { ...item, quantity };

      return {
        ...state,
        items: newItems,
        count: state.count + quantityDiff,
        total: state.total + (parseFloat(item.product.price) * quantityDiff),
      };
    }

    case "CLEAR_CART":
      return {
        items: [],
        total: 0,
        count: 0,
      };

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0,
    count: 0,
  });

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
