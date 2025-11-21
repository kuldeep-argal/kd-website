import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/hot_wheels_collection_hero.png";

interface HeroProps {
  onShopClick?: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  const handleShopClick = () => {
    if (onShopClick) {
      onShopClick();
    }
    const shopSection = document.querySelector("#shop");
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-heading font-black text-white mb-6 leading-tight">
          Fuel Your Passion for
          <br />
          <span className="text-primary">Die-Cast Collectibles</span>
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Discover premium Hot Wheels and rare die-cast models from a dedicated collector
          and trusted seller
        </p>
        <Button
          size="lg"
          className="bg-primary hover:bg-primary text-primary-foreground px-8 py-6 text-lg font-bold rounded-lg shadow-xl"
          onClick={handleShopClick}
          data-testid="button-shop-now"
        >
          Shop Now
        </Button>
      </div>
    </section>
  );
}
