import { Coffee, Award, Heart } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "Premium Beans",
    description: "We source the finest single-origin beans from sustainable farms worldwide",
  },
  {
    icon: Award,
    title: "Expert Baristas",
    description: "Our certified baristas craft each cup with precision and passion",
  },
  {
    icon: Heart,
    title: "Community First",
    description: "A welcoming space where neighbors become friends over great coffee",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-muted pt-24 sm:pt-28 md:pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
              Our <span className="text-accent">Story</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Founded in 2009, we've been serving exceptional coffee and creating memorable moments for our community. 
              Every cup tells a story of dedication, quality, and the art of coffee making.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-lg text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6">
                  <feature.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-primary text-primary-foreground rounded-2xl p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Visit Us Today</h3>
            <p className="text-lg mb-6 opacity-90">
              Experience the warmth and flavor that makes us a neighborhood favorite
            </p>
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <div className="text-left">
                <p className="font-semibold text-accent">Open Daily</p>
                <p className="text-sm opacity-90">Mon-Fri: 7AM - 8PM</p>
                <p className="text-sm opacity-90">Sat-Sun: 8AM - 9PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
