import { ShoppingCart, Plus, Minus, Trash2, X, Tag, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const FloatingCart = () => {
  const { 
    cartItems, 
    totalItems, 
    totalPrice, 
    finalPrice,
    discountAmount,
    appliedPromo,
    addToCart, 
    removeFromCart, 
    clearCart,
    applyPromoCode,
    removePromoCode 
  } = useCart();
  const { toast } = useToast();
  const [promoInput, setPromoInput] = useState("");
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  const handleApplyPromo = () => {
    setIsApplyingPromo(true);
    setTimeout(() => {
      const success = applyPromoCode(promoInput);
      if (success) {
        toast({
          title: "Promo Applied!",
          description: `${appliedPromo?.description || 'Discount applied successfully'}`,
        });
        setPromoInput("");
      } else {
        toast({
          title: "Invalid Promo Code",
          description: "Please check your code and try again.",
          variant: "destructive",
        });
      }
      setIsApplyingPromo(false);
    }, 500);
  };

  const handleRemovePromo = () => {
    removePromoCode();
    toast({
      title: "Promo Removed",
      description: "Promo code has been removed from your order.",
    });
  };

  const handleCheckout = () => {
    toast({
      title: "Order Placed!",
      description: `Your order of ${totalItems} items totaling $${finalPrice.toFixed(2)} has been placed.`,
    });
    clearCart();
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          className="fixed bottom-8 right-8 z-50 bg-cafe-dark hover:bg-cafe-medium text-cafe-cream rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 group"
          aria-label="Open cart"
        >
          <ShoppingCart className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-accent text-accent-foreground border-2 border-background animate-bounce-gentle">
              {totalItems}
            </Badge>
          )}
        </button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Your Cart
            </span>
            {totalItems > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Clear
              </Button>
            )}
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full pt-6">
          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 animate-in fade-in duration-500">
              <div className="animate-pulse-cart">
                <ShoppingCart className="w-16 h-16 text-muted-foreground mb-4" />
              </div>
              <p className="text-lg font-medium text-muted-foreground mb-2 animate-in slide-in-from-bottom duration-500 delay-100">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground animate-in slide-in-from-bottom duration-500 delay-200">
                Add items to get started
              </p>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4 pb-6">
                {cartItems.map((item, index) => (
                  <div 
                    key={item.id} 
                    className="flex gap-4 p-4 bg-muted/30 rounded-lg transition-all duration-300 hover:bg-muted/40 animate-in slide-in-from-top-2"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-md transition-transform duration-300 hover:scale-105"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 transition-transform duration-200 hover:scale-110 active:scale-95"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="font-medium w-8 text-center transition-all duration-200">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 transition-transform duration-200 hover:scale-110 active:scale-95"
                          onClick={() => addToCart(item.id, { name: item.name, price: item.price, image: item.image })}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold transition-colors duration-200">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-4">
                {/* Promo Code Section */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Tag className="h-4 w-4" />
                    Promo Code
                  </div>
                  
                  {appliedPromo ? (
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg animate-in fade-in duration-300">
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-green-800">
                          {appliedPromo.code} - {appliedPromo.description}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleRemovePromo}
                        className="text-green-600 hover:text-green-800 h-auto p-1"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter promo code"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                        className="flex-1"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && promoInput.trim()) {
                            handleApplyPromo();
                          }
                        }}
                      />
                      <Button
                        variant="outline"
                        onClick={handleApplyPromo}
                        disabled={!promoInput.trim() || isApplyingPromo}
                        className={`transition-all duration-300 ${isApplyingPromo ? 'animate-pulse' : ''}`}
                      >
                        {isApplyingPromo ? 'Applying...' : 'Apply'}
                      </Button>
                    </div>
                  )}
                  
                  {/* Available Promo Codes Hint */}
                  {!appliedPromo && (
                    <div className="text-xs text-muted-foreground">
                      Try: COFFEE10, NEWBIE, FLAT5, or BIGORDER
                    </div>
                  )}
                </div>

                {/* Pricing Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-sm text-green-600 animate-in slide-in-from-right duration-300">
                      <span>Discount ({appliedPromo?.code})</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total</span>
                    <span className={`transition-colors duration-300 ${discountAmount > 0 ? 'text-green-600' : ''}`}>
                      ${finalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
                
                <Button
                  variant="cafe"
                  size="lg"
                  className="w-full transition-transform duration-200 hover:scale-105 active:scale-95"
                  onClick={handleCheckout}
                >
                  Checkout
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default FloatingCart;
