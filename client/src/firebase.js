import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDU02Am2k--sZKXKHoxIYdhS4g_BhoPi5o",
  authDomain: "findrestaurants-deb9c.firebaseapp.com",
  projectId: "findrestaurants-deb9c",
  storageBucket: "findrestaurants-deb9c.firebasestorage.app",
  messagingSenderId: "908692195885",
  appId: "1:908692195885:web:c258be9dc13798416346a4",
  measurementId: "G-9FMNXN1HL9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export { analytics };
