import ProductCard from '../ProductCard'
import redCar from "@assets/generated_images/red_sports_car_die-cast.png";

export default function ProductCardExample() {
  return (
    <div className="max-w-sm">
      <ProductCard
        name="Classic Red Sports Car"
        price={24.99}
        image={redCar}
        onAddToCart={() => console.log('Added to cart')}
      />
    </div>
  )
}
