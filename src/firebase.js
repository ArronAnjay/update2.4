// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCVJkVVtFXggPcO0EqCqiJvU32ohHW1rWA",
  authDomain: "web-kelas-4022e.firebaseapp.com",
  projectId: "web-kelas-4022e",
  storageBucket: "web-kelas-4022e.appspot.com",
  messagingSenderId: "618604514001",
  appId: "1:618604514001:web:47e112ce791420868413f0",
  measurementId: "G-6F7L31PY58",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Lazy initialization to prevent errors when services are not available
let storage = null;
let db = null;
let auth = null;

try {
  storage = getStorage(app);
} catch (e) {
  console.warn("Firebase Storage not available:", e.message);
}

try {
  db = getFirestore(app);
} catch (e) {
  console.warn("Firebase Firestore not available:", e.message);
}

try {
  auth = getAuth(app);
} catch (e) {
  console.warn("Firebase Auth not available:", e.message);
}

export { storage, db, auth };
export const provider = new GoogleAuthProvider();
