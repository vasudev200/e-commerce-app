import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private defaultConfig: MatSnackBarConfig = {
    duration: 3000,
    horizontalPosition: 'end',
    verticalPosition: 'top',
  };

  constructor(private snackBar: MatSnackBar) {}

  showSuccess(message: string, action: string = 'OK', duration?: number): void {
    this.snackBar.open(message, action, {
      ...this.defaultConfig,
      duration: duration ?? 3000,
      panelClass: ['success-toast'],
    });
  }

  showError(message: string, action: string = 'Close', duration?: number): void {
    this.snackBar.open(message, action, {
      ...this.defaultConfig,
      duration: duration ?? 4000,
      panelClass: ['error-toast'],
    });
  }

  showInfo(message: string, action: string = 'OK', duration?: number): void {
    this.snackBar.open(message, action, {
      ...this.defaultConfig,
      duration: duration ?? 3000,
    });
  }
}
