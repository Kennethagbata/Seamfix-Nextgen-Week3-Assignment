import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Product } from '../../models/product.models';
import { StateService } from '../../services/state.service';
import { ProductService } from '../../services/product.service';
import { ProductCard } from '../../products-card/products-card.component';
import { SearchBar } from '../../search-bar/search-bar.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCard, SearchBar],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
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
      }
    });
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