import { Injectable, signal } from '@angular/core';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<User | null>(null);
  readonly isAdmin = signal(false);
  readonly ready = signal(!auth);

  constructor() {
    if (!auth || !db) return;
    onAuthStateChanged(auth, async (u) => {
      this.user.set(u);
      if (u) {
        try {
          this.isAdmin.set((await getDoc(doc(db!, 'admins', u.uid))).exists());
        } catch {
          this.isAdmin.set(false);
        }
      } else {
        this.isAdmin.set(false);
      }
      this.ready.set(true);
    });
  }

  login(email: string, password: string) {
    if (!auth) throw new Error('Firebase is not configured yet. See README.');
    return signInWithEmailAndPassword(auth, email, password);
  }

  logout() {
    return auth ? signOut(auth) : Promise.resolve();
  }
}
