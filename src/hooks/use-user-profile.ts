'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

// Define the shape of the user profile data
interface UserProfile {
  username: string;
  email: string;
  zetraCoinBalance: number;
  gloryMarkBalance: number;
  referralCode: string;
}

/**
 * Custom hook to fetch the current user's profile from Firestore.
 * It combines the user's auth state with their Firestore document data.
 *
 * @returns An object containing the user profile data and loading state.
 */
export function useUserProfile() {
  const { user } = useUser();
  const firestore = useFirestore();

  // Create a memoized document reference to the user's profile
  const userProfileRef = useMemoFirebase(() => {
    if (user && firestore) {
      return doc(firestore, 'users', user.uid);
    }
    return null; // Return null if user or firestore is not available
  }, [user, firestore]);

  // Use the useDoc hook to fetch the document data
  const { data: userProfile, isLoading, error } = useDoc<UserProfile>(userProfileRef);

  return {
    userProfile,
    isLoading,
    error,
  };
}
