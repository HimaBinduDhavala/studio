
'use client';

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { firebaseConfig, isFirebaseConfigValid } from './config';

/**
 * Initializes Firebase services safely. 
 * Returns null for services if the configuration is invalid to prevent runtime crashes.
 */
export function initializeFirebase() {
  // Check if configuration is valid before attempting initialization
  if (!isFirebaseConfigValid()) {
    // We log a warning instead of an error to avoid triggering the Next.js error overlay
    // during the initial setup phase.
    console.warn('Firebase configuration is pending. Please configure your .env file.');
    return null;
  }

  try {
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    const firestore = getFirestore(app);
    const auth = getAuth(app);
    return { app, firestore, auth };
  } catch (error) {
    console.error('Error initializing Firebase:', error);
    return null;
  }
}

export * from './provider';
export * from './client-provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
