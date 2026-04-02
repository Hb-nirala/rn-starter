// Firebase core
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAV__4dzhOgSu1KAbBd0GJWp0WYPG2CUf4',
  authDomain: 'ecom-316fe.firebaseapp.com',
  projectId: 'ecom-316fe',
  storageBucket: 'ecom-316fe.firebasestorage.app',
  messagingSenderId: '301269318214',
  appId: '1:301269318214:android:a30dacae84e4212c6d6847',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore DB
export const db = getFirestore(app);
