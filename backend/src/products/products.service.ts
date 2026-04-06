import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { productsSeed } from './products.seed';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

@Injectable()
export class ProductsService implements OnModuleInit {
  private products: Product[] = [];
  private idCounter = 1;

  onModuleInit() {
    this.seedDatabase();
  }

  seedDatabase() {
    console.log('Seeding in-memory product database...');
    if (this.products.length === 0) {
      for (const item of productsSeed) {
        this.create(item);
      }
    }
  }

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find(p => p.id === id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  create(productData: Omit<Product, 'id'>): Product {
    const newProduct = { ...productData, id: this.idCounter++ };
    this.products.push(newProduct);
    return newProduct;
  }
}
