import { useEffect, useState } from 'react';

export const useCartAnimation = () => {
  const [animatingItems, setAnimatingItems] = useState<Set<number>>(new Set());
  const [pulsingItems, setPulsingItems] = useState<Set<number>>(new Set());

  const triggerItemAnimation = (itemId: number) => {
    setAnimatingItems(prev => new Set([...prev, itemId]));
    setTimeout(() => {
      setAnimatingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(itemId);
        return newSet;
      });
    }, 600);
  };

  const triggerPulseAnimation = (itemId: number) => {
    setPulsingItems(prev => new Set([...prev, itemId]));
    setTimeout(() => {
      setPulsingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(itemId);
        return newSet;
      });
    }, 300);
  };

  return {
    animatingItems,
    pulsingItems,
    triggerItemAnimation,
    triggerPulseAnimation,
  };
};