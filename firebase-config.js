// Import Firebase SDK dari CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Konfigurasi Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCro8eNkRjCwurPB0Xfnp8EWOnzXSvO8_c",
  authDomain: "latihan-8cd58.firebaseapp.com",
  projectId: "latihan-8cd58",
  storageBucket: "latihan-8cd58.firebasestorage.app",
  messagingSenderId: "683327657317",
  appId: "1:683327657317:web:82368fa75ee3249e73fd8c",
  measurementId: "G-JE9K3NHP1N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore dan ekspor
export const db = getFirestore(app);