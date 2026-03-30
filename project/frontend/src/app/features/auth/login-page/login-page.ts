import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  showPassword = signal(false);
  isLoading = signal(false);
  errorMsg = signal('');

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      stayInLoop: [false],
    });
  }

  togglePassword() { this.showPassword.update(v => !v); }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    this.errorMsg.set('');
    // Simulate async auth
    setTimeout(() => {
      this.isLoading.set(false);
      // Navigate on success would go here
    }, 1500);
  }

  get email() { return this.form.get('email'); }
  get password() { return this.form.get('password'); }
}
