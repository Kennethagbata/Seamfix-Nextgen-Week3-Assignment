import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './navbar/navbar';
import { ProductCard } from './product-card/product-card';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

@Component({
  selector: 'app-root',
  imports: [Navbar, ProductCard, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ProductChart');

  products: Product[] = [
    {
      id: 1,
      name: 'Kids Tablet',
      description: 'Premium LED display with eye protection for safe learning.',
      price: 199.99,
      imageUrl: 'https://plus.unsplash.com/premium_photo-1663045700794-3eabe3327847?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 2,
      name: 'Toy Car',
      description: 'Durable racing car toy that keeps kids engaged and excited.',
      price: 39.99,
      imageUrl: 'https://images.unsplash.com/photo-1531693251400-38df35776dc7?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 3,
      name: 'Building Blocks',
      description: 'Creative block set that helps improve imagination and skills.',
      price: 29.99,
      imageUrl: 'https://images.unsplash.com/photo-1599409460212-39ff69649d5c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 4,
      name: 'Teddy Bear',
      description: 'Soft and cuddly teddy bear for comfort and companionship.',
      price: 25.50,
      imageUrl: 'https://images.unsplash.com/photo-1654959245667-ab62c8d00c26?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 5,
      name: 'Kids Headphones',
      description: 'Safe volume headphones designed specially for children.',
      price: 49.99,
      imageUrl: 'https://images.unsplash.com/photo-1526662092594-e98c1e356d6a?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 6,
      name: 'Story Book',
      description: 'Colorful illustrated storybook that sparks imagination.',
      price: 14.99,
      imageUrl: 'https://images.unsplash.com/photo-1584270845190-c371857dc5dc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
  ]

  cart: Product[] = [];
  searchTerm: string = '';
  filteredProducts: Product[] = [...this.products];

  onSearch(query: string): void {
    this.searchTerm = query;
    if (query.trim() === '') {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
      );
    }
  }

  onProductSelect(product: Product): void {
    const index = this.cart.findIndex(p => p.id === product.id);
    if (index > -1) {
      this.cart.splice(index, 1);
    } else {
      this.cart.push(product);
    }
  }

  isProductInCart(productId: number): boolean {
    return this.cart.some(p => p.id === productId);
  }
}