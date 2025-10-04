// Firebase client SDK setup (JS only)
"use client"

import { initializeApp, getApps } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getAnalytics, isSupported as analyticsSupported } from "firebase/analytics"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD68hwwC9fb-2fj5mAI4g80zjzA07R8JKw",
  authDomain: "test-project-3b8bd.firebaseapp.com",
  projectId: "test-project-3b8bd",
  storageBucket: "test-project-3b8bd.firebasestorage.app",
  messagingSenderId: "1029784604732",
  appId: "1:1029784604732:web:92a25fb9592473c2d23339",
  measurementId: "G-3RRPWD98N8"
};

// Initialize Firebase
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()

// Analytics is optional and only on the client
export let analytics = null
if (typeof window !== "undefined") {
  analyticsSupported().then((ok) => {
    if (ok) analytics = getAnalytics(app)
  })
}