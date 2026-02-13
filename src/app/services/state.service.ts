import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.models';

interface AppState {
  products: Product[];
  cart: Product[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private initialState: AppState = {
    products: [],
    cart: [],
    loading: false,
    error: null
  };

  private stateSubject = new BehaviorSubject<AppState>(this.initialState);

  // Read-only observable
  state$: Observable<AppState> = this.stateSubject.asObservable();

  // Selectors
  products$: Observable<Product[]> = this.state$.pipe(
    map(state => state.products)
  );

  cart$: Observable<Product[]> = this.state$.pipe(
    map(state => state.cart)
  );

  loading$: Observable<boolean> = this.state$.pipe(
    map(state => state.loading)
  );

  error$: Observable<string | null> = this.state$.pipe(
    map(state => state.error)
  );

  // Update methods
  setProducts(products: Product[]): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({
      ...currentState,
      products: [...products]
    });
  }

  addProduct(product: Product): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({
      ...currentState,
      products: [...currentState.products, product]
    });
  }

  updateProduct(product: Product): void {
    const currentState = this.stateSubject.value;
    const updatedProducts = currentState.products.map(p =>
      p.id === product.id ? { ...product } : p
    );
    this.stateSubject.next({
      ...currentState,
      products: updatedProducts
    });
  }

  deleteProduct(id: string): void {
    const currentState = this.stateSubject.value;
    const updatedProducts = currentState.products.filter(p => p.id !== id);
    this.stateSubject.next({
      ...currentState,
      products: updatedProducts
    });
  }

  addToCart(product: Product): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({
      ...currentState,
      cart: [...currentState.cart, product]
    });
  }

  removeFromCart(productId: string): void {
    const currentState = this.stateSubject.value;
    const updatedCart = currentState.cart.filter(p => p.id !== productId);
    this.stateSubject.next({
      ...currentState,
      cart: updatedCart
    });
  }

  toggleCart(product: Product): void {
    const currentState = this.stateSubject.value;
    const isInCart = currentState.cart.some(p => p.id === product.id);
    
    if (isInCart) {
      this.removeFromCart(product.id);
    } else {
      this.addToCart(product);
    }
  }

  setLoading(loading: boolean): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({
      ...currentState,
      loading
    });
  }

  setError(error: string | null): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({
      ...currentState,
      error
    });
  }

  clearError(): void {
    this.setError(null);
  }

  getCurrentState(): AppState {
    return this.stateSubject.value;
  }
}