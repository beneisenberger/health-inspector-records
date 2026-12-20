import { DatePipe } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { DataService } from '../data.service';
import { Message, Order, Post, Release } from '../models';
import { renderMarkdown, slugify } from '../markdown';

type Tab = 'posts' | 'releases' | 'orders' | 'messages';

@Component({
  selector: 'app-admin',
  imports: [FormsModule, DatePipe],
  template: `
    <div class="admin-bar">
      <h1>Admin</h1>
      <span class="grow"></span>
      <button class="btn-link" (click)="logout()">Sign out</button>
    </div>
    <div class="tabs">
      @for (t of tabs; track t) {
        <button [class.active]="tab() === t" (click)="tab.set(t)">{{ t === 'posts' ? 'updates' : t }}</button>
      }
    </div>
    @if (status()) { <p class="notice">{{ status() }}</p> }

    @switch (tab()) {
      @case ('posts') {
        @if (post(); as p) {
          <form class="form" (ngSubmit)="savePost()">
            <label>Title <input name="title" [(ngModel)]="p.title" required /></label>
            <label>Cover image (optional)
              <input type="file" accept="image/*" (change)="upload($event, 'cover')" />
              @if (p.imageUrl) { <img [src]="p.imageUrl" alt="" width="120" /> }
            </label>
            <label>Body
              <textarea name="body" rows="14" [(ngModel)]="p.body" placeholder="Write here. Blank line = new paragraph. **bold**, *italic*, [link](https://…), ## Heading"></textarea>
            </label>
            <label>Insert image into body <input type="file" accept="image/*" (change)="upload($event, 'body')" /></label>
            <label class="inline"><input type="checkbox" name="published" [(ngModel)]="p.published" /> Published</label>
            <div class="row">
              <button class="btn" type="submit">Save</button>
              <button class="btn-link" type="button" (click)="post.set(null)">Cancel</button>
            </div>
            <details><summary>Preview</summary><div class="post" [innerHTML]="preview(p.body)"></div></details>
          </form>
        } @else {
          <div class="row">
            <button class="btn" (click)="newPost()">New post</button>
          </div>
          @for (p of data.posts(); track p.id) {
            <div class="row-item">
              <div class="grow"><strong>{{ p.title }}</strong>
                <span class="muted"> · {{ p.createdAt | date: 'mediumDate' }} · {{ p.published ? 'published' : 'draft' }}</span></div>
              <button class="btn-link" (click)="post.set({ ...p })">Edit</button>
              <button class="btn-link" (click)="removePost(p)">Delete</button>
            </div>
          }
        }
      }

      @case ('releases') {
        @if (release(); as r) {
          <form class="form" (ngSubmit)="saveRelease()">
            <label>Catalog # <input name="catalog" [(ngModel)]="r.catalog" placeholder="HI-011" required /></label>
            <label>Artist <input name="artist" [(ngModel)]="r.artist" required /></label>
            <label>Title <input name="title" [(ngModel)]="r.title" required /></label>
            <label>Year <input name="year" type="number" [(ngModel)]="r.year" required /></label>
            <label>Cover image <input type="file" accept="image/*" (change)="upload($event, 'release')" />
              @if (r.imageUrl) { <img [src]="r.imageUrl" alt="" width="120" /> }</label>
            <label>Description <textarea name="description" rows="5" [(ngModel)]="r.description"></textarea></label>
            <label>Bandcamp URL <input name="bandcamp" [(ngModel)]="r.bandcampUrl" /></label>
            <label>Spotify URL <input name="spotify" [(ngModel)]="r.spotifyUrl" /></label>
            <label>Apple Music URL <input name="apple" [(ngModel)]="r.appleMusicUrl" /></label>
            <label>YouTube Music URL <input name="ytmusic" [(ngModel)]="r.youtubeMusicUrl" /></label>
            <label>Tidal URL <input name="tidal" [(ngModel)]="r.tidalUrl" /></label>
            <label>Amazon Music URL <input name="amazon" [(ngModel)]="r.amazonMusicUrl" /></label>
            <label>Discogs URL <input name="discogs" [(ngModel)]="r.discogsUrl" /></label>
            <fieldset>
              <legend>Formats for sale (set stock to 0 to mark sold out)</legend>
              @for (f of r.formats; track $index) {
                <div class="row">
                  <input [name]="'type' + $index" [(ngModel)]="f.type" placeholder="Cassette / CD / Vinyl" />
                  <input [name]="'price' + $index" type="number" min="0" step="0.01" [(ngModel)]="f.price" placeholder="Price" />
                  <input [name]="'stock' + $index" type="number" min="0" [(ngModel)]="f.stock" placeholder="Stock" />
                  <button type="button" class="btn-link" (click)="r.formats.splice($index, 1)">Remove</button>
                </div>
              }
              <button type="button" class="btn-link" (click)="r.formats.push({ type: '', price: 10, stock: 0 })">+ Add format</button>
            </fieldset>
            <div class="row">
              <button class="btn" type="submit">Save</button>
              <button class="btn-link" type="button" (click)="release.set(null)">Cancel</button>
            </div>
          </form>
        } @else {
          <div class="row">
            <button class="btn" (click)="newRelease()">New release</button>
            @if (!data.storedReleases().length) { <button class="btn" (click)="importSeed()">Import existing catalog</button> }
          </div>
          @for (r of data.storedReleases(); track r.id) {
            <div class="row-item">
              <img [src]="r.imageUrl" alt="" width="48" height="48" />
              <div class="grow"><strong>{{ r.title }}</strong> <span class="muted">· {{ r.artist }} · {{ r.catalog }}</span>
                <div class="muted">{{ stockSummary(r) }}</div></div>
              <button class="btn-link" (click)="release.set(clone(r))">Edit</button>
              <button class="btn-link" (click)="removeRelease(r)">Delete</button>
            </div>
          }
        }
      }

      @case ('orders') {
        @for (o of orders(); track o.id) {
          <div class="row-item order">
            <div class="grow">
              <strong>{{ o.name }}</strong> <span class="muted">· {{ o.email }} · {{ o.createdAt | date: 'medium' }}</span>
              <div>{{ lines(o) }} — total \${{ o.amountTotal / 100 }} · <em>{{ o.status }}</em></div>
              <pre class="muted">{{ address(o) }}</pre>
            </div>
            @if (o.status !== 'shipped') { <button class="btn" (click)="data.markShipped(o.id)">Mark shipped</button> }
          </div>
        } @empty { <p class="muted">No orders yet.</p> }
      }

      @case ('messages') {
        @for (m of messages(); track m.id) {
          <div class="row-item">
            <div class="grow">
              <strong>{{ m.name }}</strong> <a [href]="'mailto:' + m.email">{{ m.email }}</a>
              <span class="muted"> · {{ m.createdAt | date: 'medium' }}</span>
              <p>{{ m.message }}</p>
            </div>
            <button class="btn-link" (click)="data.deleteMessage(m.id)">Delete</button>
          </div>
        } @empty { <p class="muted">No messages.</p> }
      }
    }
  `
})
export class AdminComponent implements OnDestroy {
  data = inject(DataService);
  private auth = inject(AuthService);
  private router = inject(Router);

  tabs: Tab[] = ['posts', 'releases', 'orders', 'messages'];
  tab = signal<Tab>('posts');
  status = signal('');
  post = signal<(Omit<Post, 'id'> & { id?: string }) | null>(null);
  release = signal<Release | null>(null);
  orders = signal<Order[]>([]);
  messages = signal<Message[]>([]);
  private unsubs = [this.data.listenOrders((o) => this.orders.set(o)), this.data.listenMessages((m) => this.messages.set(m))];

  ngOnDestroy() {
    this.unsubs.forEach((u) => u());
  }

  async logout() {
    await this.auth.logout();
    this.router.navigateByUrl('/');
  }

  private async run(fn: () => Promise<unknown>, ok: string) {
    try {
      await fn();
      this.status.set(ok);
    } catch (e: any) {
      this.status.set('Error: ' + (e.message ?? e));
    }
  }

  preview = renderMarkdown;
  clone = (r: Release): Release => structuredClone(r);

  newPost() {
    this.post.set({ title: '', slug: '', body: '', published: false, createdAt: Date.now() });
  }

  async savePost() {
    const p = this.post();
    if (!p?.title.trim()) return;
    const existingSlug = p.id ? p.slug : '';
    let slug = existingSlug || slugify(p.title) || 'post';
    if (!existingSlug && this.data.posts().some((x) => x.slug === slug)) slug += '-' + Date.now().toString(36);
    await this.run(async () => {
      await this.data.savePost({ ...p, slug });
      this.post.set(null);
    }, 'Post saved.');
  }

  async removePost(p: Post) {
    if (confirm(`Delete "${p.title}"?`)) await this.run(() => this.data.deletePost(p.id), 'Post deleted.');
  }

  newRelease() {
    const next = Math.max(0, ...this.data.storedReleases().map((r) => r.order)) + 1;
    this.release.set({
      id: '', artist: '', title: '', year: new Date().getFullYear(), catalog: 'HI-' + String(next).padStart(3, '0'),
      imageUrl: '', description: '', bandcampUrl: '', formats: [{ type: 'Cassette', price: 8, stock: 0 }], order: next
    });
  }

  async saveRelease() {
    const r = this.release();
    if (!r || !r.title.trim() || !r.catalog.trim()) return;
    const id = r.id || slugify(r.catalog);
    const formats = r.formats.filter((f) => f.type.trim()).map((f) => ({ type: f.type.trim(), price: Number(f.price), stock: Math.max(0, Math.floor(Number(f.stock) || 0)) }));
    await this.run(async () => {
      await this.data.saveRelease({ ...r, id, formats });
      this.release.set(null);
    }, 'Release saved.');
  }

  async removeRelease(r: Release) {
    if (confirm(`Delete "${r.title}"?`)) await this.run(() => this.data.deleteRelease(r.id), 'Release deleted.');
  }

  importPosts() {
    return this.run(() => this.data.importSeedPosts(), 'Imported the 2 archived posts.');
  }

  importSeed() {
    return this.run(() => this.data.importSeedReleases(), 'Imported. Set stock for each release so it can be bought.');
  }

  stockSummary(r: Release) {
    return r.formats.map((f) => `${f.type}: $${f.price} (${f.stock} in stock)`).join(' · ');
  }

  lines(o: Order) {
    return o.items.map((i) => `${i.quantity}× ${i.title} (${i.formatType})`).join(', ');
  }

  address(o: Order) {
    const a = o.shipping?.address;
    return a ? [o.shipping.name, a.line1, a.line2, `${a.city ?? ''} ${a.state ?? ''} ${a.postal_code ?? ''}`, a.country].filter(Boolean).join('\n') : '';
  }

  async upload(ev: Event, target: 'cover' | 'body' | 'release') {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.status.set('Uploading…');
    await this.run(async () => {
      const url = await this.data.uploadImage(file);
      if (target === 'release') this.release.update((r) => r && { ...r, imageUrl: url });
      else if (target === 'cover') this.post.update((p) => p && { ...p, imageUrl: url });
      else this.post.update((p) => p && { ...p, body: `${p.body}\n\n![](${url})\n\n` });
    }, target === 'body' ? 'Image inserted at the end of the body.' : 'Image uploaded.');
    input.value = '';
  }
}
