import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Product } from '../models/product.models';
import { StateService } from '../services/state.service';
import { ProductService } from '../services/product.service';
import { ProductCard } from '../products-card/products-card.component';
import { SearchBar } from '../search-bar/search-bar.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCard, SearchBar],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products$: Observable<Product[]>;
  cart$: Observable<Product[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  
  filteredProducts: Product[] = [];
  cartItems: Product[] = [];

  constructor(
    private stateService: StateService,
    private productService: ProductService
  ) {
    this.products$ = this.stateService.products$;
    this.cart$ = this.stateService.cart$;
    this.loading$ = this.stateService.loading$;
    this.error$ = this.stateService.error$;
  }

  ngOnInit(): void {
    this.loadProducts();
    
    // Subscribe to products and cart
    this.products$.subscribe(products => {
      this.filteredProducts = products;
    });
    
    this.cart$.subscribe(cart => {
      this.cartItems = cart;
    });
  }

  loadProducts(): void {
    this.stateService.setLoading(true);
    this.stateService.clearError();

    this.productService.getAll().subscribe({
      next: (products) => {
        this.stateService.setProducts(products);
        this.stateService.setLoading(false);
      },
      error: (error) => {
        this.stateService.setError(error);
        this.stateService.setLoading(false);
        
        // Fallback to mock data if API fails
        this.loadMockData();
      }
    });
  }

loadMockData(): void {
  const mockProducts: Product[] = [
    {
      id: "1",
      name: "Wireless Headphones",
      description: "High‑quality Bluetooth over‑ear headphones with noise cancellation.",
      price: 199.99,
      imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=688&auto=format&fit=crop",
      inStock: true,
      rating: 4.5,
      category: "Electronics"
    },
    {
      id: "2",
      name: "Classic Leather Wallet",
      description: "Handmade genuine leather wallet with RFID protection.",
      price: 49.99,
      imageUrl: "https://plus.unsplash.com/premium_photo-1681589453747-53fd893fa420?q=80&w=869&auto=format&fit=crop",
      inStock: true,
      rating: 4,
      category: "Accessories"
    },
    {
      id: "3",
      name: "Smartwatch",
      description: "Fitness tracking smartwatch with heart rate monitor. Very durable.",
      price: 149.99,
      imageUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=688&auto=format&fit=crop",
      inStock: true,
      rating: 4.3,
      category: "Electronics"
    },
    {
      id: "4",
      name: "Coffee Maker",
      description: "12‑cup programmable coffee maker with auto shut‑off.",
      price: 59.95,
      imageUrl: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-1.2.1&w=400",
      inStock: true,
      rating: 4.1,
      category: "Home Appliances"
    },
    {
      id: "5",
      name: "Backpack",
      description: "Durable travel backpack with multiple compartments.",
      price: 69.99,
      imageUrl: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?ixlib=rb-1.2.1&w=400",
      inStock: false,
      rating: 4.4,
      category: "Travel"
    },
    {
      id: "6",
      name: "Desk Lamp",
      description: "Adjustable LED desk lamp with touch controls. DC and AC.",
      price: 34.5,
      imageUrl: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-1.2.1&w=400",
      inStock: true,
      rating: 5,
      category: "Home Decor"
    }
  ];

  this.stateService.setProducts(mockProducts);
}


  onSearch(query: string): void {
    this.products$.subscribe(allProducts => {
      if (query.trim() === '') {
        this.filteredProducts = allProducts;
      } else {
        this.filteredProducts = allProducts.filter(product =>
          product.name.toLowerCase().includes(query.toLowerCase())
        );
      }
    });
  }

  onProductSelect(product: Product): void {
    this.stateService.toggleCart(product);
  }

  isProductInCart(productId: string): boolean {
    return this.cartItems.some(p => p.id === productId);
  }
}