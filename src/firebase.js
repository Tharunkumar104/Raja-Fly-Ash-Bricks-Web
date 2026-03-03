// firebase.js

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAGvipMqdsfYxEyCuA6n0Pew1MsljerZZc",
  authDomain: "moisture-and-mix-control.firebaseapp.com",
  databaseURL: "https://moisture-and-mix-control-default-rtdb.firebaseio.com",
  projectId: "moisture-and-mix-control",
  storageBucket: "moisture-and-mix-control.firebasestorage.app",
  messagingSenderId: "165634040544",
  appId: "1:165634040544:web:a1e1178b6a36e916b56685"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Realtime Database
export const db = getDatabase(app);