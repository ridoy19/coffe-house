import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import coffee1 from "@/assets/coffee-1.jpg";
import coffee2 from "@/assets/coffee-2.jpg";
import pastry1 from "@/assets/pastry-1.jpg";

const blogPosts = [
  {
    id: 1,
    title: "The Art of Perfect Espresso",
    excerpt: "Learn the secrets behind pulling the perfect espresso shot, from bean selection to extraction time.",
    image: coffee1,
    category: "Coffee Guide",
    date: "Nov 5, 2025",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Seasonal Menu Highlights",
    excerpt: "Discover our new fall-inspired beverages and pastries, crafted with locally sourced ingredients.",
    image: pastry1,
    category: "Menu Updates",
    date: "Nov 1, 2025",
    readTime: "3 min read",
  },
  {
    id: 3,
    title: "Coffee Bean Origins Explained",
    excerpt: "Explore the journey of coffee beans from farm to cup and understand what makes each origin unique.",
    image: coffee2,
    category: "Education",
    date: "Oct 28, 2025",
    readTime: "7 min read",
  },
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 bg-muted/30 pt-24 sm:pt-28 md:pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            From Our <span className="text-accent">Blog</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Coffee culture, recipes, and stories from our cafe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <Badge className="absolute top-4 left-4 bg-cafe-dark text-cafe-cream">
                  {post.category}
                </Badge>
              </div>
              <CardHeader>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </span>
                </div>
                <CardTitle className="text-xl group-hover:text-accent transition-colors">
                  {post.title}
                </CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="group/btn p-0 h-auto font-semibold">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Posts
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
