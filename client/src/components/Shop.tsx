import ProductCard from "./ProductCard";
import { useToast } from "@/hooks/use-toast";
import redCar from "@assets/generated_images/red_sports_car_die-cast.png";
import blackCar from "@assets/generated_images/black_muscle_car_die-cast.png";
import silverCar from "@assets/generated_images/silver_racing_car_die-cast.png";
import blueCar from "@assets/generated_images/blue_convertible_die-cast.png";
import yellowCar from "@assets/generated_images/yellow_sports_car_die-cast.png";
import greenCar from "@assets/generated_images/green_off-road_truck_die-cast.png";

export default function Shop() {
  const { toast } = useToast();

  const products = [
    {
      name: "Classic Red Sports Car",
      price: 24.99,
      image: redCar,
    },
    {
      name: "Black Muscle Car",
      price: 29.99,
      image: blackCar,
    },
    {
      name: "Silver Racing Legend",
      price: 34.99,
      image: silverCar,
    },
    {
      name: "Blue Convertible Dream",
      price: 22.99,
      image: blueCar,
    },
    {
      name: "Yellow Speed Demon",
      price: 27.99,
      image: yellowCar,
    },
    {
      name: "Green Off-Road Beast",
      price: 31.99,
      image: greenCar,
    },
  ];

  const handleAddToCart = (productName: string) => {
    toast({
      title: "Added to Cart",
      description: `${productName} has been added to your cart.`,
    });
  };

  return (
    <section id="shop" className="py-20 bg-accent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Featured Cars
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Premium die-cast models handpicked for collectors
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.name}
              {...product}
              onAddToCart={() => handleAddToCart(product.name)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
