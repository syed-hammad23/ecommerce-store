// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
apiKey: "AIzaSyDZzA4NQ4GTu_VqjwSu46IX0kSfi-QroEM",
  authDomain: "body-store-cd64d.firebaseapp.com",
  projectId: "body-store-cd64d",
  storageBucket: "body-store-cd64d.firebasestorage.app",
  messagingSenderId: "211051117685",
  appId: "1:211051117685:web:7b84cab4d4edae114ccc3c",
  measurementId: "G-199VD122SM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;