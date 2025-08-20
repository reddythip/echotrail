import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';
import { collection, addDoc, serverTimestamp, doc, setDoc } from 'firebase/firestore';
import { db, auth } from '../firebase/firebaseConfig';
import { getAuth } from 'firebase/auth';

/**
 * Ensures a userId exists in AsyncStorage and Firestore.
 * If not, creates a new user in Firestore 'user_table' collection.
 */
export async function ensureUser() {
  try {
    // Use the authenticated Firebase UID when available
    const currentAuth = auth || getAuth();
    const firebaseUser = currentAuth.currentUser;

    let localUserId = await AsyncStorage.getItem('userId');

    if (firebaseUser) {
      // Prefer Firebase UID as the canonical user id
      const uid = firebaseUser.uid;
      // Sync local storage
      if (localUserId !== uid) {
        await AsyncStorage.setItem('userId', uid);
      }

      const userDoc = {
        userId: uid,
        email: `${uid}@echo.local`,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        status: 'active',
      };

      // Use setDoc with the uid as the document id so security rules depending on auth.uid work
      await setDoc(doc(db, 'user_table', uid), userDoc, { merge: true });
      return uid;
    }

    // No firebase auth user — fall back to local uuid
    if (!localUserId) {
      localUserId = uuid.v4();
      await AsyncStorage.setItem('userId', localUserId);
      const userDoc = {
        userId: localUserId,
        email: `${localUserId}@echo.local`,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        status: 'active',
      };
      await addDoc(collection(db, 'user_table'), userDoc);
    }
    return localUserId;
  } catch (error) {
    console.error('Error ensuring user:', error);
    throw error;
  }
}
