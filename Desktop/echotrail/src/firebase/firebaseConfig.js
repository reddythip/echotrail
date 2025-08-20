// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDHp2UlSn-tw5cWToG-d47ZiQlwhQazlbw",
  authDomain: "echotrail-cb81d.firebaseapp.com",
  projectId: "echotrail-cb81d",
  storageBucket: "echotrail-cb81d.appspot.com",
  messagingSenderId: "130052522495",
  appId: "1:130052522495:ios:08d16b2faa624cfde8e7ca",
  measurementId: "G-8YQKX0C9Z3",
  databaseURL: "https://echotrail-cb81d-default-rtdb.firebaseio.com",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
// Initialize Firebase Auth. If React Native specific persistence helpers are
// available (firebase/auth/react-native) they can be used, but many Expo
// projects prefer the simpler web getAuth(app) which works cross-platform.
const auth = getAuth(app);

export { db, storage, app, auth };