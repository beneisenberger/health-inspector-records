import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-thanks',
  imports: [RouterLink],
  template: `
    <h1>Thank you!</h1>
    <p>Your order is confirmed. A receipt is on its way to your email, and we'll ship it out soon.</p>
    <a routerLink="/">Back to releases</a>
  `
})
export class ThanksComponent {
  constructor() {
    inject(CartService).clear();
  }
}
