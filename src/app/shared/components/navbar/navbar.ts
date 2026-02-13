import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import * as CartSelectors from '../../../store/cart.selectors';
import { AuthService } from '../../../core/services/auth-service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})
export class NavbarComponent implements OnInit, OnDestroy {
  cartTotal$!: Observable<number>;
  cartBounce = false;
  userName = '';
  userEmail = '';
  userImage = '';
  private destroy$ = new Subject<void>();

  constructor(
    public authService: AuthService,
    public themeService: ThemeService,
    private store: Store,
    private router: Router
  ) {
    this.cartTotal$ = this.store.select(CartSelectors.selectTotalItems);
    this.loadUserInfo();
  }

  private loadUserInfo(): void {
    const user = this.authService.getUser();
    if (user) {
      this.userName = user.username;
      this.userEmail = user.email;
      this.userImage = user.image;
    }
  }

  ngOnInit(): void {
    this.cartTotal$.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.cartBounce = true;
      setTimeout(() => (this.cartBounce = false), 400);
    });

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.loadUserInfo();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
