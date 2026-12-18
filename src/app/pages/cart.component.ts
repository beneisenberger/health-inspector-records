import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  template: `
    <h1>Cart</h1>
    @if (!cart.items().length) {
      <p>Your cart is empty. <a routerLink="/">Browse releases</a></p>
    } @else {
      @for (i of cart.items(); track i.releaseId + i.formatType) {
        <div class="cart-line">
          <img [src]="i.release.imageUrl" alt="" width="64" height="64" />
          <div class="grow">
            <strong>{{ i.release.title }}</strong> <span class="muted">({{ i.release.artist }})</span><br />
            <span class="muted">{{ i.formatType }} · \${{ i.format.price }}</span>
          </div>
          <input type="number" min="0" [max]="i.format.stock" [value]="i.quantity"
                 (change)="cart.setQuantity(i, +$any($event.target).value)" aria-label="Quantity" />
          <button class="btn-link" (click)="cart.setQuantity(i, 0)">Remove</button>
        </div>
      }
      <p class="total">Subtotal: <strong>\${{ cart.subtotal() }}</strong></p>
      <p class="muted">Shipping is calculated at checkout (US and international).</p>
      <button class="btn" (click)="go()" [disabled]="busy()">Checkout</button>
      @if (error()) { <p class="error">{{ error() }}</p> }
    }
  `
})
export class CartComponent {
  cart = inject(CartService);
  busy = signal(false);
  error = signal('');

  async go() {
    this.busy.set(true);
    this.error.set('');
    try {
      await this.cart.checkout();
    } catch (e: any) {
      this.error.set(e.message ?? 'Checkout failed. Please try again.');
      this.busy.set(false);
    }
  }
}
