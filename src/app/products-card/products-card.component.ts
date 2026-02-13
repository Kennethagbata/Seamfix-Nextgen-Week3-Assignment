import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../models/product.models';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './products-card.component.html',
  styleUrls: ['./products-card.component.scss']
})
export class ProductCard {

  @Input() product!: Product;
  @Input() isInCart: boolean = false;

  @Output() productSelect = new EventEmitter<Product>();

  selectProduct(event: Event) {
    event.stopPropagation();
    this.productSelect.emit(this.product);
  }
}
