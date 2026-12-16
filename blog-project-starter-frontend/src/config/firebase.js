import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBaYvY79SDr4RPpGhKTd-XwBE3xo1S8FDk",
  authDomain: "blog-app-3f132.firebaseapp.com",
  projectId: "blog-app-3f132",
  storageBucket: "blog-app-3f132.firebasestorage.app",
  messagingSenderId: "318092090378",
  appId: "1:318092090378:web:f15f87a8788ffbe6b4d3f3",
  measurementId: "G-Y9EKYHQTXM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };