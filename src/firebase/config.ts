'use client';

/**
 * Firebase configuration object using the credentials provided.
 */
export const firebaseConfig = {
  apiKey: "AIzaSyCTvZIZADebL1iBi0G-XqjTJUvDnPAQNAQ",
  authDomain: "studio-4057281839-69b07.firebaseapp.com",
  projectId: "studio-4057281839-69b07",
  storageBucket: "studio-4057281839-69b07.firebasestorage.app",
  messagingSenderId: "174727713917",
  appId: "1:174727713917:web:1ada1eec351b7270eccd14"
};

/**
 * Validates if the essential Firebase configuration properties are present and valid.
 */
export const isFirebaseConfigValid = () => {
  const { apiKey, projectId, appId } = firebaseConfig;
  return !!(apiKey && projectId && appId && !apiKey.includes('your-'));
};
