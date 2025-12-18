import { Link } from "react-router-dom";
import { Clock, Users, Utensils, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const packages = [
  {
    id: "1n2d",
    name: "1 Night / 2 Days",
    tagline: "Weekend Escape",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1974&auto=format&fit=crop",
    price: "₹4,999",
    priceNote: "per person",
    highlights: [
      { icon: Clock, text: "2 Days Experience" },
      { icon: Users, text: "2-6 Guests" },
      { icon: Utensils, text: "3 Meals Included" },
    ],
    activities: ["Boat Safari", "Bird Watching", "Cottage Stay"],
    popular: true,
  },
  {
    id: "2n3d",
    name: "2 Nights / 3 Days",
    tagline: "Complete Adventure",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1974&auto=format&fit=crop",
    price: "₹8,999",
    priceNote: "per person",
    highlights: [
      { icon: Clock, text: "3 Days Experience" },
      { icon: Users, text: "2-10 Guests" },
      { icon: Utensils, text: "7 Meals Included" },
    ],
    activities: ["Deep Forest Tour", "Village Visit", "Fishing Experience", "Organic Farm"],
    popular: false,
  },
  {
    id: "day-tour",
    name: "Day Outing",
    tagline: "Quick Getaway",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1952&auto=format&fit=crop",
    price: "₹2,499",
    priceNote: "per person",
    highlights: [
      { icon: Clock, text: "Full Day" },
      { icon: Users, text: "4-15 Guests" },
      { icon: Utensils, text: "Lunch Included" },
    ],
    activities: ["Boat Ride", "Mangrove Trail", "Local Cuisine"],
    popular: false,
  },
];

const FeaturedPackages = () => {
  return (
    <section className="py-20 bg-secondary/50 bg-nature-pattern">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Our Packages
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Curated Tour Packages
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Choose from our carefully designed packages that offer the perfect 
            blend of adventure, relaxation, and authentic experiences.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card
              key={pkg.id}
              className="group overflow-hidden border-border bg-card hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                {pkg.popular && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                )}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-background/80 text-sm">{pkg.tagline}</p>
                  <h3 className="font-display text-2xl font-bold text-background">
                    {pkg.name}
                  </h3>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Highlights */}
                <div className="flex flex-wrap gap-4 mb-4">
                  {pkg.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <highlight.icon className="w-4 h-4 text-primary" />
                      <span>{highlight.text}</span>
                    </div>
                  ))}
                </div>

                {/* Activities */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {pkg.activities.map((activity, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs"
                    >
                      {activity}
                    </span>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-foreground">{pkg.price}</span>
                    <span className="text-sm text-muted-foreground ml-1">{pkg.priceNote}</span>
                  </div>
                  <Button asChild variant="outline" className="group/btn border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <Link to={`/packages/${pkg.id}`}>
                      View Details
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link to="/packages">
              View All Packages
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPackages;
