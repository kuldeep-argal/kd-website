import { Star, Award, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function About() {
  const features = [
    {
      icon: Star,
      title: "Passionate Collector",
      description: "Years of expertise in curating premium die-cast models",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Only authentic Hot Wheels and top-tier collectibles",
    },
    {
      icon: Shield,
      title: "Trusted Seller",
      description: "Guaranteed authenticity and secure transactions",
    },
  ];

  return (
    <section id="about" className="py-20 bg-accent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            About KD Die Cast Car
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your premier destination for premium die-cast collectibles
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
              A Passion for Miniature Excellence
            </h3>
            <p className="text-foreground mb-4 leading-relaxed">
              KD Die Cast Car was born from a lifelong passion for collecting Hot Wheels
              and premium die-cast models. What started as a personal hobby has evolved
              into a trusted source for enthusiasts and collectors worldwide.
            </p>
            <p className="text-foreground leading-relaxed">
              We specialize in rare finds, limited editions, and classic models that fuel
              the collector's spirit. Every car in our collection is carefully selected,
              authenticated, and preserved to ensure you receive only the finest quality.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="p-6 text-center hover-elevate transition-all"
                data-testid={`card-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <feature.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h4 className="font-heading font-bold text-foreground mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
