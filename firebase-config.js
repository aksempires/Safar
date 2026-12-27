// Firebase Configuration for Safar (Browser / GitHub Pages / Cloudflare Pages Ready)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCthNb2_iTkTP8qXOntN0clKGafsLbp7j8",
  authDomain: "safar-81eaf.firebaseapp.com",
  projectId: "safar-81eaf",
  storageBucket: "safar-81eaf.firebasestorage.app",
  messagingSenderId: "417193667157",
  appId: "1:417193667157:web:5f5d031c3ed14837ab42dc",
  measurementId: "G-NXV11CXWZR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Safely initialize Analytics (prevents crashes if blocked by browser/ad-blocker)
let analytics = null;
try {
  analytics = getAnalytics(app);
} catch (err) {
  console.warn("Firebase Analytics not initialized:", err);
}

export { app, db, auth, analytics, firebaseConfig };
