import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StateService } from '../services/state.service';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.models';

@Component({
  selector: 'app-create-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-product.component.html',
  styleUrls: ['./create-product.component.scss']
})
export class CreateProductComponent {
  productForm: FormGroup;
  submitted = false;
  loading = false;
  error: string | null = null;
  success = false;

  constructor(
    private fb: FormBuilder,
    private stateService: StateService,
    private productService: ProductService,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: ['', [Validators.required, Validators.min(0.01)]],
      imageUrl: ['', [Validators.required, Validators.pattern(/https?:\/\/.+/)]],
      inStock: [true],
      rating: ['', [Validators.required, Validators.min(0), Validators.max(5)]]
    });
  }

  get f() {
    return this.productForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.error = null;

    if (this.productForm.invalid) {
      return;
    }

    this.loading = true;
    const newProduct = this.productForm.value;

    this.productService.createProduct(newProduct).subscribe({
      next: (product) => {
        this.stateService.addProduct(product);
        this.loading = false;
        this.success = true;
        
        // Reset form and redirect after 1.5 seconds
        setTimeout(() => {
          this.router.navigate(['/products']);
        }, 1500);
      },
      error: (error) => {
        this.error = error;
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/products']);
  }
}