import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth , setPersistence, browserLocalPersistence } from "firebase/auth";

const firebaseConfig = {
   apiKey: "AIzaSyCTgfTsAVFYFSvE3lFsFC-Xe1S4R40qZVM",
  authDomain: "ydmun-2026.firebaseapp.com",
  projectId: "ydmun-2026",
  storageBucket: "ydmun-2026.firebasestorage.app",
  messagingSenderId: "325836779368",
  appId: "1:325836779368:web:400c79221b36a1a8d8b0dd",
  measurementId: "G-PHL47REKMF"
};



const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);
