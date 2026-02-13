import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CartItem } from '../../../store/cart.actions';
import * as CartSelectors from '../../../store/cart.selectors';
import * as CartActions from '../../../store/cart.actions';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrls: ['./cart.scss'],
})
export class CartComponent implements OnInit {
  cartItems$!: Observable<CartItem[]>;
  totalItems$!: Observable<number>;
  totalPrice$!: Observable<number>;

  constructor(
    private store: Store<any>,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    this.cartItems$ = this.store.select(CartSelectors.selectCartItems);
    this.totalItems$ = this.store.select(CartSelectors.selectTotalItems);
    this.totalPrice$ = this.store.select(CartSelectors.selectTotalPrice);
  }

  removeItem(productId: number) {
    this.store.dispatch(CartActions.removeFromCart({ productId }));
    this.toastService.showInfo('Item removed from cart');
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity > 0) {
      this.store.dispatch(CartActions.updateQuantity({ productId, quantity }));
    } else {
      this.store.dispatch(CartActions.removeFromCart({ productId }));
      this.toastService.showInfo('Item removed from cart');
    }
  }
}
