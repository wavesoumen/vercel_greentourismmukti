import { Link } from "react-router-dom";
import { Leaf, Shield, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "100% sustainable practices protecting the delicate mangrove ecosystem",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Licensed guides and safety protocols for worry-free exploration",
  },
  {
    icon: Heart,
    title: "Community First",
    description: "Supporting local livelihoods through responsible tourism",
  },
];

const AboutPreview = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop"
                  alt="Sundarbans boat"
                  className="rounded-2xl w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=2070&auto=format&fit=crop"
                  alt="Eco cottage"
                  className="rounded-2xl w-full h-64 object-cover"
                />
              </div>
              <div className="pt-8 space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1974&auto=format&fit=crop"
                  alt="Nature"
                  className="rounded-2xl w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1974&auto=format&fit=crop"
                  alt="Forest"
                  className="rounded-2xl w-full h-48 object-cover"
                />
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl">
              <p className="font-display text-4xl font-bold">10+</p>
              <p className="text-sm">Years of Experience</p>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              About Sundarbans
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              The World's Largest
              <br />
              <span className="text-primary">Mangrove Forest</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              The Sundarbans, a UNESCO World Heritage Site, spans across India and Bangladesh. 
              Home to the majestic Royal Bengal Tiger, it's a unique ecosystem where rivers 
              meet the sea, creating a mystical landscape of waterways and dense mangrove forests.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              At Mukti Green Tourism, we're committed to showcasing this natural wonder 
              while preserving it for future generations through sustainable and responsible 
              tourism practices.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link to="/about-sundarbans">
                Learn More About Sundarbans
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
