import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../data.service';
import { renderMarkdown } from '../markdown';
import { SEED_POSTS } from '../seed-posts';

const PAGE_SIZE = 10;

@Component({
  selector: 'app-updates',
  imports: [RouterLink, DatePipe],
  template: `
    <h1>Updates</h1>
    @if (!data.postsLoaded()) { <p class="muted">Loading…</p> }
    @else if (!all().length) { <p class="muted">No updates yet.</p> }
    @for (p of visible(); track p.id) {
      <article class="post" [id]="p.slug">
        <h2>{{ p.title }}</h2>
        <p class="muted">{{ p.createdAt | date: 'longDate' }}</p>
        @if (p.imageUrl) { <img class="hero" [src]="p.imageUrl" alt="" /> }
        <div [innerHTML]="html(p.body)"></div>
      </article>
    }
    @if (pages() > 1) {
      <nav class="pager">
        @if (current() > 1) { <a [routerLink]="[]" [queryParams]="{ page: current() - 1 }">← Newer</a> }
        <span class="muted">Page {{ current() }} of {{ pages() }}</span>
        @if (current() < pages()) { <a [routerLink]="[]" [queryParams]="{ page: current() + 1 }">Older →</a> }
      </nav>
    }
  `
})
export class UpdatesComponent {
  data = inject(DataService);
  page = input<string>();
  html = renderMarkdown;

  all = computed(() => {
    // Archived posts are hard-coded; posts created in the admin are added on top.
    const live = this.data.posts().filter((p) => p.published && !SEED_POSTS.some((s) => s.slug === p.slug));
    return [...live, ...SEED_POSTS].sort((a, b) => b.createdAt - a.createdAt);
  });
  pages = computed(() => Math.max(1, Math.ceil(this.all().length / PAGE_SIZE)));
  current = computed(() => Math.min(this.pages(), Math.max(1, Math.floor(Number(this.page())) || 1)));
  visible = computed(() => this.all().slice((this.current() - 1) * PAGE_SIZE, this.current() * PAGE_SIZE));
}
