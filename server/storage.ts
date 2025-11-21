import { type Product, type InsertProduct, type ContactMessage, type InsertContactMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.products = new Map();
    this.contactMessages = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const initialProducts: InsertProduct[] = [
      {
        name: "Classic Red Sports Car",
        price: "24.99",
        image: "/generated_images/red_sports_car_die-cast.png",
        description: "A stunning red sports car with premium detailing",
      },
      {
        name: "Black Muscle Car",
        price: "29.99",
        image: "/generated_images/black_muscle_car_die-cast.png",
        description: "Iconic black muscle car with authentic styling",
      },
      {
        name: "Silver Racing Legend",
        price: "34.99",
        image: "/generated_images/silver_racing_car_die-cast.png",
        description: "Sleek silver racer with championship pedigree",
      },
      {
        name: "Blue Convertible Dream",
        price: "22.99",
        image: "/generated_images/blue_convertible_die-cast.png",
        description: "Classic blue convertible with detailed interior",
      },
      {
        name: "Yellow Speed Demon",
        price: "27.99",
        image: "/generated_images/yellow_sports_car_die-cast.png",
        description: "High-performance yellow sports car",
      },
      {
        name: "Green Off-Road Beast",
        price: "31.99",
        image: "/generated_images/green_off-road_truck_die-cast.png",
        description: "Rugged green off-road truck with premium build",
      },
    ];

    initialProducts.forEach((product) => {
      const id = randomUUID();
      this.products.set(id, { ...product, id, description: product.description ?? null });
    });
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id, description: insertProduct.description ?? null };
    this.products.set(id, product);
    return product;
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
