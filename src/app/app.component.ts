import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './cart.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header class="site-header">
      <a routerLink="/" class="brand"><img src="/assets/logo-image.jpg" alt="" width="40" height="40" /> Health Inspector Records</a>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Releases</a>
        <a routerLink="/artists" routerLinkActive="active">Artists</a>
        <a routerLink="/updates" routerLinkActive="active">Updates</a>
        <a routerLink="/about" routerLinkActive="active">About</a>
        <a routerLink="/contact" routerLinkActive="active">Contact</a>
        <a routerLink="/cart" routerLinkActive="active">Cart @if (cart.count()) { <span class="badge">{{ cart.count() }}</span> }</a>
      </nav>
    </header>
    <main><router-outlet /></main>
    <footer class="site-footer">© Health Inspector Records · Omaha, NE · <a routerLink="/admin">Admin</a></footer>
  `
})
export class AppComponent {
  cart = inject(CartService);
}
