
'use client';

import React, { useEffect, useState } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';
import { Auth } from 'firebase/auth';
import { initializeFirebase, FirebaseProvider } from './index';
import { AlertCircle, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const FirebaseClientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<{
    app: FirebaseApp;
    firestore: Firestore;
    auth: Auth;
  } | null>(null);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const initializedServices = initializeFirebase();
    if (initializedServices) {
      setServices(initializedServices);
    } else {
      setError(true);
    }
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full border-2 border-destructive/20 shadow-2xl">
          <CardHeader className="text-center space-y-4 pt-8">
            <div className="h-16 w-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto">
              <ShieldAlert className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl font-black text-slate-900">Config Required</CardTitle>
            <CardDescription className="text-slate-500 font-medium">
              Firebase configuration is missing or invalid.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pb-8 text-center">
            <div className="bg-slate-100 p-4 rounded-xl text-xs font-mono text-slate-700 text-left overflow-x-auto">
              Please check your <span className="text-primary font-bold">.env</span> file and ensure all 
              <span className="text-primary"> NEXT_PUBLIC_FIREBASE_*</span> variables are set correctly.
            </div>
            <p className="text-sm text-slate-600">
              Once credentials are added, restart the development server to apply changes.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!services) return null;

  return (
    <FirebaseProvider app={services.app} firestore={services.firestore} auth={services.auth}>
      {children}
    </FirebaseProvider>
  );
};
