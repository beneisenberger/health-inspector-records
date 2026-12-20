import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './cart.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header class="site-header">
      <a routerLink="/" class="brand" (click)="close()"><img src="/assets/logo-image.jpg" alt="" width="40" height="40" /> <span>Health Inspector Records</span></a>
      <button type="button" class="burger" [class.open]="open()" (click)="toggle()" [attr.aria-expanded]="open()" aria-controls="menu" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </header>
    <nav id="menu" class="menu" [class.open]="open()" [attr.aria-hidden]="!open()" [attr.inert]="open() ? null : ''">
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" (click)="close()" style="--i:0">Releases</a>
      <a routerLink="/about" routerLinkActive="active" (click)="close()" style="--i:1">About</a>
      <a routerLink="/cart" routerLinkActive="active" (click)="close()" style="--i:2">Cart @if (cart.count()) { <span class="badge">{{ cart.count() }}</span> }</a>
    </nav>
    <main><router-outlet /></main>
    <footer class="site-footer">© Health Inspector Records · Omaha, NE · <a routerLink="/admin">Admin</a></footer>
  `
})
export class AppComponent {
  cart = inject(CartService);
  open = signal(false);

  toggle() { this.open.update((v) => !v); this.sync(); }
  close() { this.open.set(false); this.sync(); }

  @HostListener('document:keydown.escape')
  onEscape() { this.close(); }

  private sync() { document.body.classList.toggle('menu-open', this.open()); }
}
