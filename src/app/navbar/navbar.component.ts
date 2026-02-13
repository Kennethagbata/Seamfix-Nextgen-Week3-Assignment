import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { StateService } from '../services/state.service';
import { Product } from '../models/product.models';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  isAuthenticated$: Observable<boolean>;
  cart$: Observable<Product[]>;
  currentUser: string | null = null;
  cartCount = 0;

  constructor(
    private authService: AuthService,
    private stateService: StateService,
    private router: Router
  ) {
    this.isAuthenticated$ = this.authService.isAuthenticated$;
    this.cart$ = this.stateService.cart$;
  }

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    
    // Subscribe to cart changes
    this.cart$.subscribe(cart => {
      this.cartCount = cart.length;
    });
  }

  logout(): void {
    this.authService.logout();
  }
}