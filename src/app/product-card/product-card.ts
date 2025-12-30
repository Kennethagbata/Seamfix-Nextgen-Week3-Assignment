import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})

export class ProductCard {
  @Input() product!: Product;
  @Input() isSelected: boolean = false;
  @Output() productSelected = new EventEmitter<Product>();

  onCardClick(): void {
    this.productSelected.emit(this.product);
  }
}
