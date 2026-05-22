
'use client';

/**
 * Firebase configuration object utilizing environment variables.
 * These variables are defined in your .env file.
 */
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/**
 * Validates if the essential Firebase configuration properties are present and valid.
 */
export const isFirebaseConfigValid = () => {
  const { apiKey, projectId, appId } = firebaseConfig;
  
  if (!apiKey || !projectId || !appId) return false;

  // Placeholder check to prevent runtime errors with default templates
  const placeholders = ['your-api-key', 'your-project-id', 'your-app-id', ''];
  if (placeholders.includes(apiKey) || placeholders.includes(projectId) || placeholders.includes(appId)) return false;

  return true;
};
