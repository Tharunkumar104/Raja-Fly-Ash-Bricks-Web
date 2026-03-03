import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAGvipMqdsfYxEyCuA6n0Pew1MsljerZZc",
  authDomain: "moisture-and-mix-control.firebaseapp.com",
  databaseURL: "https://moisture-and-mix-control-default-rtdb.firebaseio.com",
  projectId: "moisture-and-mix-control",
  storageBucket: "moisture-and-mix-control.firebasestorage.app",
  messagingSenderId: "165634040544",
  appId: "1:165634040544:web:a1e1178b6a36e916b56685",
  measurementId: "G-SX4EWR1V78",
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);