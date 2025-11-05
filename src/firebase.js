// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDi8ypVqdFVAa0dvVHuFHSW13_r1C-z5eA",
  authDomain: "healthcare-45270.firebaseapp.com",
  projectId: "healthcare-45270",
  storageBucket: "healthcare-45270.firebasestorage.app",
  messagingSenderId: "192596833171",
  appId: "1:192596833171:web:e538faad26d10194566e66",
  measurementId: "G-GGKM17RR76"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
