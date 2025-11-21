import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  onAddToCart?: () => void;
}

export default function ProductCard({ name, price, image, onAddToCart }: ProductCardProps) {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart();
    }
    console.log(`Added ${name} to cart`);
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all group" data-testid={`card-product-${name.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className="aspect-square overflow-hidden bg-card">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
          {name}
        </h3>
        <p className="text-2xl font-bold text-primary" data-testid={`text-price-${name.toLowerCase().replace(/\s+/g, "-")}`}>
          ${price.toFixed(2)}
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button
          className="w-full bg-primary hover:bg-primary text-primary-foreground font-bold"
          onClick={handleAddToCart}
          data-testid={`button-add-to-cart-${name.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
