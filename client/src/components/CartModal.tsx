import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { Trash2, Plus, Minus } from "lucide-react";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { state, dispatch } = useCart();

  const updateQuantity = (productId: string, newQuantity: number) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { productId, quantity: newQuantity },
    });
  };

  const removeItem = (productId: string) => {
    dispatch({
      type: "REMOVE_ITEM",
      payload: { productId },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-auto" data-testid="modal-cart">
        <DialogHeader>
          <DialogTitle>Carrito de Compras</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mb-6">
          {state.items.length === 0 ? (
            <p className="text-gray-500 text-center py-8" data-testid="text-cart-empty">
              Tu carrito está vacío
            </p>
          ) : (
            state.items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                className="flex items-center space-x-3 p-3 border rounded-lg"
                data-testid={`cart-item-${item.product.id}`}
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-12 h-12 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{item.product.name}</h4>
                  <p className="text-sm text-gray-600">${item.product.price}</p>
                  {item.selectedSize && (
                    <p className="text-xs text-gray-500">Talla: {item.selectedSize}</p>
                  )}
                  {item.selectedColor && (
                    <p className="text-xs text-gray-500">Color: {item.selectedColor}</p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="w-8 h-8 p-0"
                    data-testid={`button-decrease-${item.product.id}`}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span 
                    className="w-8 text-center text-sm"
                    data-testid={`text-quantity-${item.product.id}`}
                  >
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="w-8 h-8 p-0"
                    data-testid={`button-increase-${item.product.id}`}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(item.product.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                  data-testid={`button-remove-${item.product.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))
          )}
        </div>

        {state.items.length > 0 && (
          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold">Total:</span>
              <span 
                className="text-xl font-bold text-fashion-purple"
                data-testid="text-cart-total"
              >
                ${state.total.toFixed(2)}
              </span>
            </div>
            <Button 
              className="w-full gradient-bg text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              data-testid="button-checkout"
            >
              Proceder al Checkout
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
