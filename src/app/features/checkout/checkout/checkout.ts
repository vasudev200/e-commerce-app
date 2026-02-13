import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CartItem } from '../../../store/cart.actions';
import * as CartSelectors from '../../../store/cart.selectors';
import * as CartActions from '../../../store/cart.actions';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.scss'],
})
export class CheckoutComponent implements OnInit {
  cartItems$!: Observable<CartItem[]>;
  totalItems$!: Observable<number>;
  totalPrice$!: Observable<number>;

  constructor(
    private store: Store,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.cartItems$ = this.store.select(CartSelectors.selectCartItems);
    this.totalItems$ = this.store.select(CartSelectors.selectTotalItems);
    this.totalPrice$ = this.store.select(CartSelectors.selectTotalPrice);
  }

  placeOrder() {
    this.store.dispatch(CartActions.clearCart());
    this.toastService.showSuccess('Order placed successfully!');
  }
}

