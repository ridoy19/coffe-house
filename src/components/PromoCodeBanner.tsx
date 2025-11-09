import { useState, useEffect } from "react";
import { Tag, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PromoBanner {
  id: number;
  code: string;
  description: string;
  color: string;
  expires?: string;
}

const promoOffers: PromoBanner[] = [
  {
    id: 1,
    code: "COFFEE10",
    description: "Get 10% off your first order!",
    color: "bg-gradient-to-r from-amber-500 to-orange-500",
  },
  {
    id: 2,
    code: "NEWBIE",
    description: "15% off for new customers - orders over $20",
    color: "bg-gradient-to-r from-blue-500 to-purple-500",
  },
  {
    id: 3,
    code: "BIGORDER",
    description: "20% off orders over $50 (max $15 discount)",
    color: "bg-gradient-to-r from-green-500 to-emerald-500",
  }
];

const PromoCodeBanner = () => {
  const [currentPromo, setCurrentPromo] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPromo((prev) => (prev + 1) % promoOffers.length);
        setIsAnimating(false);
      }, 150);
    }, 5000);

    return () => clearInterval(timer);
  }, [isVisible]);

  const dismissBanner = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  const promo = promoOffers[currentPromo];

  return (
    <div 
      className={`${promo.color} text-white py-3 px-4 relative overflow-hidden`}
      data-promo-banner
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Tag className="h-4 w-4 flex-shrink-0" />
          <div className={`transition-all duration-300 ${isAnimating ? 'opacity-0 transform translate-y-2' : 'opacity-100 transform translate-y-0'}`}>
            <span className="font-semibold mr-2">{promo.code}:</span>
            <span className="text-sm">{promo.description}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex space-x-1">
            {promoOffers.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentPromo ? 'bg-white' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={dismissBanner}
            className="text-white hover:bg-white/20 h-auto p-1"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 animate-pulse"></div>
      </div>
    </div>
  );
};

export default PromoCodeBanner;