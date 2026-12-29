import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const requiredConfig = Object.values(firebaseConfig);
export const firebaseConfigured = requiredConfig.every((value) =>
  Boolean(value),
);

let app: FirebaseApp | null = null;

if (firebaseConfigured) {
  // Reuse an existing Firebase app during Vite HMR and initialize only once.
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  const siteKey = import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY;
  if (siteKey) {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(siteKey),
      isTokenAutoRefreshEnabled: true,
    });
  }
}

const auth: Auth | null = app ? getAuth(app) : null;
const db: Firestore | null = app ? getFirestore(app) : null;

export { app, auth, db };

export function requireFirebase<T>(service: T | null, serviceName: string): T {
  if (!service) {
    throw new Error(
      `Firebase ${serviceName} is not configured. Add the VITE_FIREBASE_* values to .env.`,
    );
  }
  return service;
}

// App Check preparation: initialize App Check in the browser only after the
// project has a site key. The Firebase Console configuration is intentionally
// left to deployment because each hosting domain needs its own registration.
export const appCheckSiteKey =
  import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY ?? "";
