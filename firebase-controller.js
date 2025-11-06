// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC8aP32qnxpDEB_M3d4aHNs0YhFvbqEi3Y",
  authDomain: "aplikasi-nilai-mahasiswa-21457.firebaseapp.com",
  projectId: "aplikasi-nilai-mahasiswa-21457",
  storageBucket: "aplikasi-nilai-mahasiswa-21457.firebasestorage.app",
  messagingSenderId: "1078303268651",
  appId: "1:1078303268651:web:6cea6a13515c624bc5af6e",
  measurementId: "G-SYGSZ6S9LX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore
const db = getFirestore(app);

// Export untuk digunakan di file lain
export { db, analytics, app };