import { Injectable, computed, signal } from '@angular/core';
import {
  collection, deleteDoc, doc, onSnapshot, orderBy, query, setDoc, addDoc, updateDoc, writeBatch
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from './firebase';
import { Message, Order, Post, Release } from './models';
import { SEED_RELEASES } from './seed-releases';
import { SEED_POSTS } from './seed-posts';

@Injectable({ providedIn: 'root' })
export class DataService {
  // Raw Firestore releases (admin uses this); the public site falls back to the built-in catalog while it's empty.
  readonly storedReleases = signal<Release[]>([]);
  readonly releases = computed(() => {
    const stored = this.storedReleases();
    if (!stored.length) return this.releasesLoaded() ? SEED_RELEASES : stored;
    // Streaming links missing in Firestore fall back to the built-in catalog so new links show without a re-import.
    const keys = ['spotifyUrl', 'appleMusicUrl', 'youtubeMusicUrl', 'tidalUrl', 'amazonMusicUrl', 'discogsUrl'] as const;
    return stored.map((r) => {
      const seed = SEED_RELEASES.find((s) => s.id === r.id);
      if (!seed) return r;
      const merged: Release = { ...r };
      for (const k of keys) if (!merged[k] && seed[k]) merged[k] = seed[k];
      return merged;
    });
  });
  readonly posts = signal<Post[]>(db ? [] : SEED_POSTS);
  readonly releasesLoaded = signal(!db);
  readonly postsLoaded = signal(!db);

  constructor() {
    if (!db) return;
    onSnapshot(query(collection(db, 'releases'), orderBy('order', 'desc')), (snap) => {
      this.storedReleases.set(snap.docs.map((d) => ({ ...(d.data() as Release), id: d.id })));
      this.releasesLoaded.set(true);
    }, () => this.releasesLoaded.set(true));
    onSnapshot(query(collection(db, 'posts'), orderBy('createdAt', 'desc')), (snap) => {
      this.posts.set(snap.docs.map((d) => ({ ...(d.data() as Post), id: d.id })));
      this.postsLoaded.set(true);
    }, () => this.postsLoaded.set(true));
  }

  private requireDb() {
    if (!db) throw new Error('Firebase is not configured yet. See README.');
    return db;
  }

  async savePost(post: Omit<Post, 'id'> & { id?: string }) {
    const d = this.requireDb();
    const { id, ...data } = post;
    if (id) await setDoc(doc(d, 'posts', id), data);
    else await addDoc(collection(d, 'posts'), data);
  }

  deletePost(id: string) {
    return deleteDoc(doc(this.requireDb(), 'posts', id));
  }

  async saveRelease(release: Release) {
    const { id, ...data } = release;
    await setDoc(doc(this.requireDb(), 'releases', id), data);
  }

  deleteRelease(id: string) {
    return deleteDoc(doc(this.requireDb(), 'releases', id));
  }

  async importSeedReleases() {
    const d = this.requireDb();
    const batch = writeBatch(d);
    for (const { id, ...data } of SEED_RELEASES) batch.set(doc(d, 'releases', id), data);
    await batch.commit();
  }

  async importSeedPosts() {
    const d = this.requireDb();
    const batch = writeBatch(d);
    for (const { id, ...data } of SEED_POSTS) batch.set(doc(d, 'posts', id), data);
    await batch.commit();
  }

  async uploadImage(file: File): Promise<string> {
    if (!storage) throw new Error('Firebase is not configured yet. See README.');
    const r = ref(storage, `uploads/${Date.now()}-${file.name.replace(/[^\w.-]+/g, '_')}`);
    await uploadBytes(r, file);
    return getDownloadURL(r);
  }

  listen<T extends { id: string }>(name: string, cb: (items: T[]) => void) {
    const d = this.requireDb();
    return onSnapshot(query(collection(d, name), orderBy('createdAt', 'desc')), (snap) =>
      cb(snap.docs.map((x) => ({ ...(x.data() as any), id: x.id }) as T))
    );
  }

  listenOrders(cb: (o: Order[]) => void) {
    return this.listen<Order>('orders', cb);
  }

  listenMessages(cb: (m: Message[]) => void) {
    return this.listen<Message>('messages', cb);
  }

  markShipped(orderId: string) {
    return updateDoc(doc(this.requireDb(), 'orders', orderId), { status: 'shipped' });
  }

  deleteMessage(id: string) {
    return deleteDoc(doc(this.requireDb(), 'messages', id));
  }

  sendMessage(m: Omit<Message, 'id' | 'createdAt'>) {
    return addDoc(collection(this.requireDb(), 'messages'), { ...m, createdAt: Date.now() });
  }
}
