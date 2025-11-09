import { Button } from "@/components/ui/button";
import heroImage from "@/assets/cafe-hero.jpg";
import { Coffee, MapPin } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cafe-dark/90 via-cafe-dark/70 to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6 animate-fade-in">
            <Coffee className="w-8 h-8 text-accent" />
            <span className="text-accent font-semibold text-lg">Coffee House</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-primary-foreground leading-tight animate-fade-in">
            Crafted with Love,
            <br />
            <span className="text-accent">Served with Passion</span>
          </h1>

          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl animate-fade-in">
            Experience the perfect blend of premium coffee, premium pastries, and warm hospitality in the heart of the city.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
            <a href="#menu">
              <Button size="lg" variant="cafe" className="text-lg w-full sm:w-auto">
                View Our Menu
              </Button>
            </a>
            <a href="#contact">
              <Button size="lg" variant="outline" className="text-lg border-2 border-primary-foreground text-cafe-dark hover:bg-primary-foreground hover:text-cafe-dark w-full sm:w-auto">
                <MapPin className="w-5 h-5 mr-2" />
                Visit Us
              </Button>
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-primary-foreground animate-fade-in">
            <div>
              <p className="text-3xl font-bold text-accent">100+</p>
              <p className="text-sm">Coffee Varieties</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">15+</p>
              <p className="text-sm">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">10K+</p>
              <p className="text-sm">Happy Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
