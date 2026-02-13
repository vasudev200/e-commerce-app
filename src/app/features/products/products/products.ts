import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Product, ProductService } from '../../../core/services/product-service';
import { Store } from '@ngrx/store';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '../../../core/services/toast.service';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';

import * as CartActions from '../../../store/cart.actions';
@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrls: ['./products.scss'],
})
export class ProductsComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  categories$ = new BehaviorSubject<{ slug: string; name: string }[]>([]);
  products$ = new BehaviorSubject<Product[]>([]);
  loading$ = new BehaviorSubject<boolean>(true);

  categoryControl = new FormControl<string>('');
  pageSize = 10;
  pageIndex = 0;
  totalProducts = 0;

  private selectedCategory = '';

  constructor(
    private productService: ProductService,
    private store: Store,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  ngAfterViewInit() {
  }

  loadCategories() {
    this.productService.getCategories().subscribe({
      next: (categories) => this.categories$.next(categories),
      error: (err) => {
        console.error('Error loading categories:', err);
        this.toastService.showError('Failed to load categories');
      }
    });
  }

  loadProducts() {
    this.loading$.next(true);

    this.productService
      .getProducts(this.selectedCategory, this.pageIndex, this.pageSize)
      .pipe(
        tap((response) => {
          this.totalProducts = response.total ?? 0;
          if (this.paginator) {
            this.paginator.pageIndex = this.pageIndex;
          }
        })
      )
      .subscribe({
        next: (response) => {
          this.products$.next(response.products ?? []);
          this.loading$.next(false);
        },
        error: (err) => {
          console.error('Error loading products:', err);
          this.loading$.next(false);
          this.toastService.showError('Failed to load products');
        }
      });
  }

  onCategoryChange(event: MatSelectChange) {
    this.selectedCategory = (event.value as string) || '';
    this.pageIndex = 0;
    if (this.paginator) {
      this.paginator.pageIndex = 0;
    }
    this.loadProducts();
  }

  handlePageEvent(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadProducts();
  }

  addToCart(product: Product) {
    this.store.dispatch(
      CartActions.addToCart({
        product: {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: 1
        }
      })
    );

    this.toastService.showSuccess(`Added ${product.title} to cart!`);
  }
}
