import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-service';
import { Router } from '@angular/router';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss'],
})
export class SignupComponent {
  signupForm: FormGroup;
  loading = false;
  error: string | null = null;
  success: string | null = null;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastService: ToastService
  ) {
    this.signupForm = this.fb.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    if (this.signupForm.invalid) return;

    this.loading = true;
    this.error = null;
    this.success = null;

    this.authService.signup(this.signupForm.value).subscribe({
      next: () => {
        this.toastService.showSuccess('Account created successfully! You can now log in.');
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        this.loading = false;
        const errorMsg = err?.error?.message || 'Failed to sign up. Please try again.';
        this.error = errorMsg;
        this.toastService.showError(errorMsg);
      },
      complete: () => (this.loading = false),
    });
  }
}

