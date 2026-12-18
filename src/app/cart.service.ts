import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { httpsCallable } from 'firebase/functions';
import { functions } from './firebase';
import { CartLine, Release } from './models';
import { DataService } from './data.service';

const KEY = 'hir-cart';

function load(): CartLine[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private data = inject(DataService);
  readonly lines = signal<CartLine[]>(load());

  // Lines joined with current release data; unknown/sold-out lines are dropped.
  readonly items = computed(() =>
    this.lines().flatMap((l) => {
      const release = this.data.releases().find((r) => r.id === l.releaseId);
      const format = release?.formats.find((f) => f.type === l.formatType);
      return release && format ? [{ ...l, release, format }] : [];
    })
  );
  readonly count = computed(() => this.items().reduce((n, i) => n + i.quantity, 0));
  readonly subtotal = computed(() => this.items().reduce((n, i) => n + i.quantity * i.format.price, 0));

  constructor() {
    effect(() => localStorage.setItem(KEY, JSON.stringify(this.lines())));
  }

  add(release: Release, formatType: string) {
    const stock = release.formats.find((f) => f.type === formatType)?.stock ?? 0;
    this.lines.update((ls) => {
      const existing = ls.find((l) => l.releaseId === release.id && l.formatType === formatType);
      if (existing) {
        return ls.map((l) => (l === existing ? { ...l, quantity: Math.min(l.quantity + 1, stock) } : l));
      }
      return stock > 0 ? [...ls, { releaseId: release.id, formatType, quantity: 1 }] : ls;
    });
  }

  setQuantity(line: CartLine, quantity: number) {
    const stock = this.items().find((i) => i.releaseId === line.releaseId && i.formatType === line.formatType)?.format.stock ?? 1;
    const q = Math.max(0, Math.min(Math.floor(quantity) || 0, stock));
    this.lines.update((ls) =>
      ls.flatMap((l) => (l === line || (l.releaseId === line.releaseId && l.formatType === line.formatType) ? (q ? [{ ...l, quantity: q }] : []) : [l]))
    );
  }

  clear() {
    this.lines.set([]);
  }

  async checkout(): Promise<void> {
    if (!functions) throw new Error('Payments are not configured yet. See README.');
    const create = httpsCallable<{ lines: CartLine[]; origin: string }, { url: string }>(functions, 'createCheckoutSession');
    const res = await create({ lines: this.lines(), origin: window.location.origin });
    window.location.href = res.data.url;
  }
}
