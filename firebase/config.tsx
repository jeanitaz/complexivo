import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyC0CD2RlWtTIWfXgfLW_i9C67kaFgP4Wdg",
  authDomain: "app-moviles3.firebaseapp.com",
  databaseURL: "https://app-moviles3-default-rtdb.firebaseio.com",
  projectId: "app-moviles3",
  storageBucket: "app-moviles3.firebasestorage.app",
  messagingSenderId: "314588279300",
  appId: "1:314588279300:web:6c512405575923a71d3b51"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export const db = getDatabase(app)