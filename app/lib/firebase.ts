import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDoh1CoXbxmF3yp9RDsJo3S6tvCO-jF41M",
  authDomain: "teams-login-7a2c5.firebaseapp.com",
  projectId: "teams-login-7a2c5",
  storageBucket: "teams-login-7a2c5.firebasestorage.app",
  messagingSenderId: "201305965525",
  appId: "1:201305965525:web:a1564e4bae8cb039bd735c",
  measurementId: "G-MM7GQP2BQN",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
