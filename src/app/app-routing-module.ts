import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuardGuard } from './core/guards/auth-guard-guard';

const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () =>
      import('./features/auth/auth-module').then((m) => m.AuthModule),
  },
  {
    path: 'products',
    canActivate: [authGuardGuard],
    loadChildren: () =>
      import('./features/products/products-module').then(
        (m) => m.ProductsModule
      ),
  },
  {
    path: 'cart',
    canActivate: [authGuardGuard],
    loadChildren: () =>
      import('./features/cart/cart-module').then((m) => m.CartModule),
  },
  {
    path: 'checkout',
    canActivate: [authGuardGuard],
    loadChildren: () =>
      import('./features/checkout/checkout-module').then(
        (m) => m.CheckoutModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
