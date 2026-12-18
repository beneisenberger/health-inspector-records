import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { firebaseConfigured } from '../firebase';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  template: `
    <h1>Admin login</h1>
    @if (!configured) {
      <p class="error">Firebase isn't configured yet — see README.md to connect it.</p>
    }
    @if (auth.user() && auth.ready() && !auth.isAdmin()) {
      <p class="error">Signed in as {{ auth.user()?.email }}, but this account is not an admin.</p>
      <button class="btn" (click)="auth.logout()">Sign out</button>
    } @else {
      <form class="form" (ngSubmit)="submit()">
        <label>Email <input name="email" type="email" [(ngModel)]="email" autocomplete="username" required /></label>
        <label>Password <input name="password" type="password" [(ngModel)]="password" autocomplete="current-password" required /></label>
        <button class="btn" type="submit" [disabled]="busy()">Sign in</button>
        @if (error()) { <p class="error">{{ error() }}</p> }
      </form>
    }
  `
})
export class LoginComponent {
  auth = inject(AuthService);
  private router = inject(Router);
  configured = firebaseConfigured;
  email = '';
  password = '';
  busy = signal(false);
  error = signal('');

  constructor() {
    effect(() => {
      if (this.auth.isAdmin()) this.router.navigateByUrl('/admin');
    });
  }

  async submit() {
    this.busy.set(true);
    this.error.set('');
    try {
      await this.auth.login(this.email, this.password);
    } catch {
      this.error.set('Sign-in failed. Check your email and password.');
    } finally {
      this.busy.set(false);
    }
  }
}
