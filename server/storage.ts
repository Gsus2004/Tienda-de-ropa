import { type Product, type InsertProduct } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;

  constructor() {
    this.products = new Map();
    this.seedData();
  }

  private seedData() {
    const seedProducts: Product[] = [
      {
        id: "1",
        name: "Blazer Elegante",
        brand: "StyleHub",
        price: "89.99",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        category: "women",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Negro", "Azul Marino", "Gris"],
        description: "Blazer elegante perfecto para ocasiones formales y casuales.",
        inStock: true,
        featured: true,
      },
      {
        id: "2",
        name: "Camisa Casual Premium",
        brand: "TrendWear",
        price: "65.00",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        category: "men",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Blanco", "Azul", "Gris"],
        description: "Camisa casual de alta calidad para el hombre moderno.",
        inStock: true,
        featured: true,
      },
      {
        id: "3",
        name: "Vestido de Verano",
        brand: "ChicMode",
        price: "120.00",
        image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        category: "women",
        sizes: ["XS", "S", "M", "L"],
        colors: ["Rosa", "Azul", "Verde"],
        description: "Vestido ligero perfecto para los días de verano.",
        inStock: true,
        featured: true,
      },
      {
        id: "4",
        name: "Jeans Premium",
        brand: "UrbanStyle",
        price: "95.00",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        category: "men",
        sizes: ["28", "30", "32", "34", "36"],
        colors: ["Azul Oscuro", "Negro", "Azul Claro"],
        description: "Jeans de corte moderno con la mejor calidad de denim.",
        inStock: true,
        featured: false,
      },
      {
        id: "5",
        name: "Bolso de Cuero",
        brand: "StyleHub",
        price: "180.00",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        category: "accessories",
        sizes: ["Único"],
        colors: ["Negro", "Marrón", "Cognac"],
        description: "Bolso de cuero genuino con diseño elegante y funcional.",
        inStock: true,
        featured: true,
      },
      {
        id: "6",
        name: "Conjunto Infantil",
        brand: "ChicMode",
        price: "45.00",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        category: "kids",
        sizes: ["2T", "3T", "4T", "5T", "6T"],
        colors: ["Rosa", "Azul", "Amarillo"],
        description: "Conjunto cómodo y colorido para los más pequeños.",
        inStock: true,
        featured: false,
      },
      {
        id: "7",
        name: "Chaqueta de Cuero",
        brand: "UrbanStyle",
        price: "250.00",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        category: "women",
        sizes: ["XS", "S", "M", "L"],
        colors: ["Negro", "Marrón"],
        description: "Chaqueta de cuero auténtico con estilo rockero.",
        inStock: true,
        featured: true,
      },
      {
        id: "8",
        name: "Zapatillas Deportivas",
        brand: "TrendWear",
        price: "135.00",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        category: "accessories",
        sizes: ["37", "38", "39", "40", "41", "42", "43"],
        colors: ["Blanco", "Negro", "Gris"],
        description: "Zapatillas cómodas para uso diario y deportivo.",
        inStock: true,
        featured: false,
      }
    ];

    seedProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      product => product.category === category
    );
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }
}

export const storage = new MemStorage();
