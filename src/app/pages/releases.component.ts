import { Component, inject, signal } from '@angular/core';
import { DataService } from '../data.service';
import { CartService } from '../cart.service';
import { Release } from '../models';
import { IconLink, LinkIconsComponent } from '../link-icons.component';
import { ARTIST_SOCIALS } from '../artist-socials';

@Component({
  selector: 'app-releases',
  imports: [LinkIconsComponent],
  template: `
    <h1>Releases</h1>
    @if (!data.releasesLoaded()) { <p class="muted">Loading…</p> }
    <div class="grid h-grid one">
      @for (r of data.releases(); track r.id) {
        <article class="card h-card">
          <img [src]="r.imageUrl" [alt]="r.title + ' cover'" [attr.loading]="$index < 2 ? 'eager' : 'lazy'" />
          <div class="card-body">
            <h2>{{ r.title }}</h2>
            <p class="muted">{{ r.artist }}@if (r.year) { · {{ r.year }} } · {{ r.catalog }}</p>
            <p>{{ r.description }}</p>
            <div class="link-groups">
              <app-link-icons [links]="links(r)" />
              @if (socials(r).length) { <app-link-icons class="social" [links]="socials(r)" /> }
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

  links(r: Release): IconLink[] {
    // Spotify/Tidal/Amazon fall back to a search link until a direct URL is set in Admin.
    const onStreaming = !!(r.spotifyUrl || r.appleMusicUrl || r.youtubeMusicUrl);
    const q = encodeURIComponent(`${r.artist} ${r.title}`);
    const all: IconLink[] = [
      { kind: 'bandcamp', url: r.bandcampUrl },
      { kind: 'spotify', url: r.spotifyUrl || (onStreaming ? `https://open.spotify.com/search/${q}/albums` : '') },
      { kind: 'applemusic', url: r.appleMusicUrl ?? '' },
      { kind: 'youtubemusic', url: r.youtubeMusicUrl ?? '' },
      { kind: 'tidal', url: r.tidalUrl || (onStreaming ? `https://tidal.com/search?q=${q}` : '') },
      { kind: 'amazonmusic', url: r.amazonMusicUrl || (onStreaming ? `https://music.amazon.com/search/${q}` : '') },
      { kind: 'discogs', url: r.discogsUrl ?? '' }
    ];
    return all.filter((l) => l.url);
  }

  socials(r: Release): IconLink[] {
    return ARTIST_SOCIALS[r.artist] ?? [];
  }

  add(r: Release, type: string) {
    this.cart.add(r, type);
    this.added.set(r.id);
  }
}
