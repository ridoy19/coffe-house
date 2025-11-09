import React, { createContext, useContext, useState } from "react";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface PromoCode {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  description: string;
  minOrderValue?: number;
  maxDiscount?: number;
}

interface CartContextType {
  cart: { [key: number]: number };
  cartItems: CartItem[];
  addToCart: (id: number, item: { name: string; price: number; image: string }) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  appliedPromo: PromoCode | null;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  discountAmount: number;
  finalPrice: number;
  addToCartWithAnimation: (id: number, item: { name: string; price: number; image: string }) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const [itemDetails, setItemDetails] = useState<{ [key: number]: { name: string; price: number; image: string } }>({});
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [animatingItems, setAnimatingItems] = useState<Set<number>>(new Set());

  // Available promo codes
  const promoCodes: PromoCode[] = [
    {
      code: 'COFFEE10',
      type: 'percentage',
      value: 10,
      description: '10% off your order',
      minOrderValue: 15
    },
    {
      code: 'NEWBIE',
      type: 'percentage',
      value: 15,
      description: '15% off for new customers',
      minOrderValue: 20
    },
    {
      code: 'FLAT5',
      type: 'fixed',
      value: 5,
      description: '$5 off your order',
      minOrderValue: 25
    },
    {
      code: 'BIGORDER',
      type: 'percentage',
      value: 20,
      description: '20% off orders over $50',
      minOrderValue: 50,
      maxDiscount: 15
    }
  ];

  const addToCart = (id: number, item: { name: string; price: number; image: string }) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setItemDetails(prev => ({ ...prev, [id]: item }));
  };

  const addToCartWithAnimation = (id: number, item: { name: string; price: number; image: string }) => {
    setAnimatingItems(prev => new Set([...prev, id]));
    addToCart(id, item);
    
    // Remove animation after duration
    setTimeout(() => {
      setAnimatingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }, 600);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) {
        newCart[id]--;
      } else {
        delete newCart[id];
      }
      return newCart;
    });
  };

  const clearCart = () => {
    setCart({});
    setAppliedPromo(null);
  };

  const applyPromoCode = (code: string): boolean => {
    const promo = promoCodes.find(p => p.code.toLowerCase() === code.toLowerCase());
    if (!promo) return false;
    
    if (promo.minOrderValue && totalPrice < promo.minOrderValue) {
      return false;
    }
    
    setAppliedPromo(promo);
    return true;
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
  };

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  
  const totalPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = itemDetails[Number(id)];
    return sum + (item?.price || 0) * qty;
  }, 0);

  const discountAmount = appliedPromo ? (() => {
    if (appliedPromo.type === 'percentage') {
      const discount = (totalPrice * appliedPromo.value) / 100;
      return appliedPromo.maxDiscount ? Math.min(discount, appliedPromo.maxDiscount) : discount;
    } else {
      return appliedPromo.value;
    }
  })() : 0;

  const finalPrice = Math.max(0, totalPrice - discountAmount);

  const cartItems: CartItem[] = Object.entries(cart).map(([id, quantity]) => ({
    id: Number(id),
    quantity,
    ...itemDetails[Number(id)],
  }));

  return (
    <CartContext.Provider value={{ 
      cart, 
      cartItems, 
      addToCart, 
      removeFromCart, 
      clearCart, 
      totalItems, 
      totalPrice,
      appliedPromo,
      applyPromoCode,
      removePromoCode,
      discountAmount,
      finalPrice,
      addToCartWithAnimation
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
