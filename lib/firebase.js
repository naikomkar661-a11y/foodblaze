import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCfMnNELLWT-dUqmeFHnLLj1fEHPaNdJZo",
  authDomain: "foodblaze.firebaseapp.com",
  projectId: "foodblaze",
  storageBucket: "foodblaze.firebasestorage.app",
  messagingSenderId: "800171166087",
  appId: "1:800171166087:web:28b8e91b775b643ca86b22",
  measurementId: "G-2EXS5QJ9F5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);