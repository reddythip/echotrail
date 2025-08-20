import React, { useEffect } from 'react';
import { Platform } from 'react-native';
// Polyfill for crypto.getRandomValues in React Native
import 'react-native-get-random-values';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import { ref, uploadBytes } from "firebase/storage";
import { db, storage } from './src/firebase/firebaseConfig';
import { AppProvider } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';
import { ensureUser } from './src/utils/useUserSetup';
import { signInAnonymously } from 'firebase/auth';
import { auth } from './src/firebase/firebaseConfig';

const App: React.FC = () => {
  useEffect(() => {
    (async () => {
      // Sign in anonymously first so subsequent Firestore writes are authenticated
      try {
        await signInAnonymously(auth);
        console.log('Signed in anonymously');
      } catch (err) {
        console.warn('Anonymous sign-in failed:', err);
      }

      // Now ensure a local user id exists and create/update the Firestore user doc
      try {
        await ensureUser();
      } catch (err) {
        console.error('ensureUser failed:', err);
      }
    })();
  }, []);

  return (
    <AppProvider>
      <AppNavigator />
    </AppProvider>
  );
};

export default App;