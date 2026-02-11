
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "gauthexamnotes.firebaseapp.com",
  projectId: "gauthexamnotes",
  storageBucket: "gauthexamnotes.firebasestorage.app",
  messagingSenderId: "127471477154",
  appId: "1:127471477154:web:6ccd9611c53210cf2252fb"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth , provider}