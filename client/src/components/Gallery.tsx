import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import redCar from "@assets/generated_images/red_sports_car_die-cast.png";
import blackCar from "@assets/generated_images/black_muscle_car_die-cast.png";
import silverCar from "@assets/generated_images/silver_racing_car_die-cast.png";
import blueCar from "@assets/generated_images/blue_convertible_die-cast.png";
import yellowCar from "@assets/generated_images/yellow_sports_car_die-cast.png";
import greenCar from "@assets/generated_images/green_off-road_truck_die-cast.png";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    { src: redCar, name: "Classic Red Sports Car" },
    { src: blackCar, name: "Black Muscle Car" },
    { src: silverCar, name: "Silver Racing Legend" },
    { src: blueCar, name: "Blue Convertible Dream" },
    { src: yellowCar, name: "Yellow Speed Demon" },
    { src: greenCar, name: "Green Off-Road Beast" },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Our Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated selection of premium die-cast collectibles
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-lg bg-card border border-card-border cursor-pointer hover-elevate active-elevate-2 transition-all"
              onClick={() => setSelectedImage(image.src)}
              data-testid={`gallery-item-${index}`}
            >
              <img
                src={image.src}
                alt={image.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <h3 className="text-white font-heading font-bold text-lg">
                  {image.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 border-0">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery preview"
              className="w-full h-auto rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
