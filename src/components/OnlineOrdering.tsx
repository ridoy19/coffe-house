import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import coffee1 from "@/assets/coffee-1.jpg";
import coffee2 from "@/assets/coffee-2.jpg";
import pastry1 from "@/assets/pastry-1.jpg";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Espresso",
    description: "Rich and bold single shot",
    price: 3.5,
    image: coffee1,
    category: "Coffee",
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Espresso with steamed milk foam",
    price: 4.5,
    image: coffee2,
    category: "Coffee",
  },
  {
    id: 3,
    name: "Croissant",
    description: "Buttery and flaky French pastry",
    price: 3.0,
    image: pastry1,
    category: "Pastry",
  },
  {
    id: 4,
    name: "Latte",
    description: "Smooth espresso with steamed milk",
    price: 4.75,
    image: coffee1,
    category: "Coffee",
  },
  {
    id: 5,
    name: "Americano",
    description: "Espresso with hot water",
    price: 3.75,
    image: coffee2,
    category: "Coffee",
  },
  {
    id: 6,
    name: "Muffin",
    description: "Fresh baked daily",
    price: 3.25,
    image: pastry1,
    category: "Pastry",
  },
];

const OnlineOrdering = () => {
  const { cart, addToCart, removeFromCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Coffee", "Pastry"];

  const filteredItems = selectedCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <section id="order" className="py-20 bg-background pt-24 sm:pt-28 md:pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Order <span className="text-accent">Online</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Skip the line and order your favorites ahead
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? "cafe" : "outline"}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredItems.map(item => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </div>
                  <Badge variant="secondary" className="ml-2">
                    ${item.price.toFixed(2)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {cart[item.id] ? (
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="font-semibold text-lg">{cart[item.id]}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => addToCart(item.id, { name: item.name, price: item.price, image: item.image })}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <Button 
                    variant="cafe" 
                    className="w-full"
                    onClick={() => addToCart(item.id, { name: item.name, price: item.price, image: item.image })}
                  >
                    Add to Cart
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OnlineOrdering;
