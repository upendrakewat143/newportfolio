// Import the functions you need from Firebase
import { initializeApp } from "firebase/app";
import { getFirestore, serverTimestamp } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD0YY8iZMCV8wdpc5Fz5BmTo7rExjtkVxY",
  authDomain: "portfolio-contact-507eb.firebaseapp.com",
  projectId: "portfolio-contact-507eb",
  storageBucket: "portfolio-contact-507eb.firebasestorage.app",
  messagingSenderId: "910051324354",
  appId: "1:910051324354:web:43da670f103612f689265b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore database and serverTimestamp
export const db = getFirestore(app);
export { serverTimestamp };