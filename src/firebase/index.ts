
'use client';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { firebaseConfig, isFirebaseConfigValid } from './config';

/**
 * Initializes Firebase services safely. 
 * Returns null for services if the configuration is invalid to prevent runtime crashes.
 */
export function initializeFirebase() {
  if (!isFirebaseConfigValid()) {
    // Return null silently; the FirebaseClientProvider handles this by showing the setup UI
    return null;
  }

  try {
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    const firestore = getFirestore(app);
    const auth = getAuth(app);
    return { app, firestore, auth };
  } catch (error) {
    // If initialization fails due to malformed config, log it and return null
    console.error('Firebase initialization error:', error);
    return null;
  }
}

export * from './provider';
export * from './client-provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
