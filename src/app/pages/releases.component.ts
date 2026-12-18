import { Component, inject, signal } from '@angular/core';
import { DataService } from '../data.service';
import { CartService } from '../cart.service';
import { Release } from '../models';

@Component({
  selector: 'app-releases',
  template: `
    <h1>Releases</h1>
    @if (!data.releasesLoaded()) { <p class="muted">Loading…</p> }
    <div class="grid">
      @for (r of data.releases(); track r.id) {
        <article class="card">
          <img [src]="r.imageUrl" [alt]="r.title + ' cover'" [attr.loading]="$index < 2 ? 'eager' : 'lazy'" />
          <div class="card-body">
            <h2>{{ r.title }}</h2>
            <p class="muted">{{ r.artist }}@if (r.year) { · {{ r.year }} } · {{ r.catalog }}</p>
            <p>{{ r.description }}</p>
            <div class="links">
              @if (r.bandcampUrl) { <a [href]="r.bandcampUrl" target="_blank" rel="noopener">Bandcamp</a> }
              @if (r.spotifyUrl) { <a [href]="r.spotifyUrl" target="_blank" rel="noopener">Spotify</a> }
              @if (r.appleMusicUrl) { <a [href]="r.appleMusicUrl" target="_blank" rel="noopener">Apple Music</a> }
              @if (r.discogsUrl) { <a [href]="r.discogsUrl" target="_blank" rel="noopener">Discogs</a> }
            </div>
            <div class="buy">
              @for (f of r.formats; track f.type) {
                @if (f.stock > 0) {
                  <button class="btn" (click)="add(r, f.type)">Buy {{ f.type }} · \${{ f.price }}</button>
                } @else {
                  <button class="btn" disabled>{{ f.type }} · sold out</button>
                }
              }
            </div>
            @if (added() === r.id) { <p class="muted">Added to cart ✓</p> }
          </div>
        </article>
      }
    </div>
  `
})
export class ReleasesComponent {
  data = inject(DataService);
  private cart = inject(CartService);
  added = signal('');

  add(r: Release, type: string) {
    this.cart.add(r, type);
    this.added.set(r.id);
  }
}
