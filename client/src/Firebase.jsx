import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBgM6lPDUTzuqOLHwZL18ti1lHfYF68dhw",
  authDomain: "malefu-d6ab1.firebaseapp.com",
  projectId: "malefu-d6ab1",
  storageBucket: "malefu-d6ab1.firebasestorage.app",
  messagingSenderId: "330599609671",
  appId: "1:330599609671:web:7a5fd387c4c80d7fc2c862",
  measurementId: "G-GVXRVP4HGY"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

export default db;