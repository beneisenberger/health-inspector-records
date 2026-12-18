import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';
import { getStorage } from 'firebase/storage';

// Paste your Firebase web app config here (Firebase console > Project settings > Your apps).
// These values are public identifiers, not secrets.
export const firebaseConfig = {
  apiKey: 'AIzaSyDuKuOkPZr3UMgbXxPOqGiOzvYcKNoSJZo',
  authDomain: 'health-inspector-records.firebaseapp.com',
  projectId: 'health-inspector-records',
  storageBucket: 'health-inspector-records.appspot.com',
  messagingSenderId: '907483343833',
  appId: '1:907483343833:web:68c04980e30154747ac7c8'
};

export const firebaseConfigured = !firebaseConfig.apiKey.startsWith('YOUR_');

const app = firebaseConfigured ? initializeApp(firebaseConfig) : null;

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const functions = app ? getFunctions(app) : null;
export const storage = app ? getStorage(app) : null;
