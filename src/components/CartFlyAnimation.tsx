import { useState, useEffect } from 'react';

interface FlyingItem {
  id: string;
  startX: number;
  startY: number;
  image: string;
}

const CartFlyAnimation = () => {
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);

  const addFlyingItem = (startX: number, startY: number, image: string) => {
    const newItem: FlyingItem = {
      id: Date.now().toString(),
      startX,
      startY,
      image,
    };
    
    setFlyingItems(prev => [...prev, newItem]);
    
    // Remove the item after animation completes
    setTimeout(() => {
      setFlyingItems(prev => prev.filter(item => item.id !== newItem.id));
    }, 1000);
  };

  // Expose the function globally for use in other components
  useEffect(() => {
    (window as any).triggerCartFlyAnimation = addFlyingItem;
    return () => {
      delete (window as any).triggerCartFlyAnimation;
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {flyingItems.map((item) => (
        <div
          key={item.id}
          className="absolute w-12 h-12 animate-fly-to-cart"
          style={{
            left: item.startX - 24,
            top: item.startY - 24,
          }}
        >
          <img
            src={item.image}
            alt="Flying item"
            className="w-full h-full object-cover rounded-full shadow-lg"
          />
        </div>
      ))}
    </div>
  );
};

export default CartFlyAnimation;