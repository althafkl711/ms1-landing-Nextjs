

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDwzLMAnpRZNWyeboHx3BoLmh7XWaksOvk",
  authDomain: "ms1-landing.firebaseapp.com",
  databaseURL: "https://ms1-landing-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ms1-landing",
  storageBucket: "ms1-landing.firebasestorage.app",
  messagingSenderId: "93159395875",
  appId: "1:93159395875:web:756ebe8e5630d97fd49796",
  measurementId: "G-LMXZWW8XR3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


