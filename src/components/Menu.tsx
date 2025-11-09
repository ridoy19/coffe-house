import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Download } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { fullMenuData } from "@/data/menuData";
import jsPDF from 'jspdf';
import coffee1 from "@/assets/coffee-1.jpg";
import coffee2 from "@/assets/coffee-2.jpg";
import pastry1 from "@/assets/pastry-1.jpg";

const menuItems = [
  {
    id: 1,
    name: "Signature Latte",
    description: "Smooth espresso with steamed milk and beautiful latte art",
    price: 5.50,
    image: coffee1,
    category: "Coffee",
  },
  {
    id: 2,
    name: "Premium Pastries",
    description: "Freshly baked croissants, muffins, and Danish pastries",
    price: 4.00,
    image: pastry1,
    category: "Bakery",
  },
  {
    id: 3,
    name: "Premium Espresso",
    description: "Rich, bold espresso shot from single-origin beans",
    price: 3.50,
    image: coffee2,
    category: "Coffee",
  },
];

const Menu = () => {
  const { addToCartWithAnimation } = useCart();
  const { toast } = useToast();

  const generateMenuPDF = () => {
    const doc = new jsPDF();
    let yPosition = 20;
    
    // Header
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("COFFEEHOUSE MENU", 20, yPosition);
    
    yPosition += 15;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Located in the heart of the city | Premium coffee & luxurious treats", 20, yPosition);
    doc.text("Open daily 6:00 AM - 10:00 PM", 20, yPosition + 5);
    
    yPosition += 20;
    
    // Menu sections
    Object.entries(fullMenuData["CoffeeHouse Menu"]).forEach(([category, subcategories]) => {
      // Check if we need a new page
      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }
      
      // Category title
      doc.setFontSize(16);
      doc.setFont("helvetica", "bold");
      doc.text(category.toUpperCase(), 20, yPosition);
      yPosition += 10;
      
      if (typeof subcategories === 'object' && subcategories !== null) {
        Object.entries(subcategories).forEach(([subcategory, items]) => {
          // Check if we need a new page
          if (yPosition > 240) {
            doc.addPage();
            yPosition = 20;
          }
          
          // Subcategory title
          doc.setFontSize(12);
          doc.setFont("helvetica", "bold");
          doc.text(subcategory, 30, yPosition);
          yPosition += 8;
          
          if (Array.isArray(items)) {
            items.forEach(item => {
              // Check if we need a new page
              if (yPosition > 270) {
                doc.addPage();
                yPosition = 20;
              }
              
              // Item name and price
              doc.setFontSize(10);
              doc.setFont("helvetica", "bold");
              doc.text(`${item.name}`, 40, yPosition);
              doc.text(`$${item.price.toFixed(2)}`, 160, yPosition);
              
              yPosition += 5;
              
              // Item description
              doc.setFont("helvetica", "normal");
              doc.setFontSize(8);
              const lines = doc.splitTextToSize(item.description, 130);
              doc.text(lines, 40, yPosition);
              yPosition += lines.length * 3 + 3;
            });
          }
          
          yPosition += 5;
        });
      }
      
      yPosition += 5;
    });
    
    // Footer
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Thank you for choosing CoffeeHouse!", 20, yPosition);
    doc.text("Visit us at: www.coffeehouse.com", 20, yPosition + 5);
    doc.text("Follow us on social media @coffeehouse", 20, yPosition + 10);
    
    return doc;
  };

  const handleDownloadPDF = () => {
    try {
      const pdf = generateMenuPDF();
      pdf.save('CoffeeHouse-Complete-Menu.pdf');
      
      toast({
        title: "Menu Downloaded!",
        description: "Complete menu PDF has been downloaded to your device.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Unable to download menu. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleAddToCart = (item: typeof menuItems[0], event: React.MouseEvent) => {
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Trigger flying animation
    if ((window as any).triggerCartFlyAnimation) {
      (window as any).triggerCartFlyAnimation(centerX, centerY, item.image);
    }
    
    addToCartWithAnimation(item.id, {
      name: item.name,
      price: item.price,
      image: item.image
    });
    
    toast({
      title: "Added to Cart!",
      description: `${item.name} has been added to your cart.`,
    });
  };

  return (
    <section id="menu" className="py-20 bg-background pt-24 sm:pt-28 md:pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Our <span className="text-accent">Menu</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of premium coffees, fresh pastries, and delicious treats
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {menuItems.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-bold text-card-foreground">{item.name}</h3>
                  <span className="text-2xl font-bold text-accent">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                
                <Button
                  onClick={(e) => handleAddToCart(item, e)}
                  className="w-full bg-cafe-dark hover:bg-cafe-medium text-cafe-cream transition-all duration-300 hover:scale-105 active:scale-95 group"
                  size="lg"
                >
                  <Plus className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-90" />
                  Add to Cart
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Want to see our full menu?</p>
          <Button
            onClick={handleDownloadPDF}
            variant="outline"
            size="lg"
            className="text-accent border-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 px-8"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Complete Menu (PDF)
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
