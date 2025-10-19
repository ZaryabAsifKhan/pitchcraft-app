import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";

import { getFunctions, httpsCallable } from "firebase/functions"; 

const firebaseConfig = {
  apiKey: "AIzaSyA9MXybhLCGu7umjqMIZft5n522GwDm2WM",
  authDomain: "pitch-craft-app-a7532.firebaseapp.com",
  projectId: "pitch-craft-app-a7532",
  storageBucket: "pitch-craft-app-a7532.firebasestorage.app",
  messagingSenderId: "168803458811",
  appId: "1:168803458811:web:aafc0b3c33f97ffd7f1a5e"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app); 
export const callGeneratePitch = httpsCallable(functions, 'generatePitch');