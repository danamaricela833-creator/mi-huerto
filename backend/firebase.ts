import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import fs from 'fs';
import path from 'path';

let isFirebaseConfigured = false;
let db: Firestore | null = null;
let app: App | null = null;

export function initializeFirebase() {
  try {
    const existingApps = getApps();
    if (existingApps.length > 0) {
      app = existingApps[0];
      db = getFirestore(app);
      isFirebaseConfigured = true;
      return { app, db, isFirebaseConfigured: true };
    }

    // Try serviceAccountKey.json in root or backend/config
    const possiblePaths = [
      path.join(process.cwd(), 'serviceAccountKey.json'),
      path.join(process.cwd(), 'backend', 'serviceAccountKey.json'),
      path.join(process.cwd(), 'backend', 'config', 'serviceAccountKey.json'),
    ];

    let serviceAccount: any = null;
    for (const keyPath of possiblePaths) {
      if (fs.existsSync(keyPath)) {
        try {
          const raw = fs.readFileSync(keyPath, 'utf8');
          serviceAccount = JSON.parse(raw);
          break;
        } catch (e) {
          console.warn(`Error reading service account from ${keyPath}:`, e);
        }
      }
    }

    // Check if JSON provided in env variable
    if (!serviceAccount && process.env.FIREBASE_SERVICE_ACCOUNT) {
      try {
        serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
      } catch (e) {
        console.warn('Error parsing FIREBASE_SERVICE_ACCOUNT env var:', e);
      }
    }

    if (serviceAccount) {
      app = initializeApp({
        credential: cert(serviceAccount),
        databaseURL: process.env.FIREBASE_DATABASE_URL || 'https://mi-huerto-7b7b4-default-rtdb.firebaseio.com'
      });
      db = getFirestore(app);
      isFirebaseConfigured = true;
      console.log('✅ Firebase Admin SDK initialized with Firestore successfully');
    } else {
      console.log('ℹ️ Firebase Admin SDK: No serviceAccountKey.json found. Utilizing built-in persistent storage engine with full Firestore schema compatibility.');
    }
  } catch (error) {
    console.warn('⚠️ Firebase Admin initialization deferred, using memory/file storage fallback:', error);
  }

  return { app, db, isFirebaseConfigured };
}

export function getFirestoreDB(): Firestore | null {
  if (!db && !isFirebaseConfigured) {
    initializeFirebase();
  }
  return db;
}

export function getFirebaseStatus() {
  return {
    isConfigured: isFirebaseConfigured,
    databaseURL: 'https://mi-huerto-7b7b4-default-rtdb.firebaseio.com',
    sdk: 'firebase-admin v14+'
  };
}

