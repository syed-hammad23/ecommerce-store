import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  User
} from 'firebase/auth';
import { auth } from '../firebase';
import useCartStore from '../store/cartStore';

interface AuthContextType {
  currentUser: User | null;
  signup: (email: string, password: string, displayName?: string) => Promise<any>;
  signin: (email: string, password: string) => Promise<any>;
  googleSignin: () => Promise<any>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (updates: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { syncWithFirestore, initializeCart } = useCartStore();

  // Sign up function
  const signup = async (email: string, password: string, displayName?: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName) {
      await updateProfile(userCredential.user, { displayName });
    }
    return userCredential.user;
  };

  // Sign in function
  const signin = async (email: string, password: string) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Sign out function
  const logout = async () => {
    // Save cart to Firestore before logging out
    if (currentUser) {
      await useCartStore.getState().persistToFirestore(currentUser.uid);
    }
    return signOut(auth);
  };

  // Password reset function
  const resetPassword = async (email: string) => {
    return sendPasswordResetEmail(auth, email);
  };

  // Google sign-in function
  const googleSignin = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    return result.user;
  };

  // Update profile function
  const updateUserProfile = async (updates: any) => {
    if (auth.currentUser) {
      return updateProfile(auth.currentUser, updates);
    }
  };

  useEffect(() => {
    // Initialize cart from localStorage on app start
    initializeCart();

    let timeoutId = setTimeout(() => {
      // In case auth state hangs, ensure app still renders after 8s
      setLoading(false);
    }, 8000);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in, sync cart with Firestore
        await syncWithFirestore(user.uid);
      } else {
        // User is signed out, initialize from localStorage
        initializeCart();
      }

      setCurrentUser(user);
      setLoading(false);
      clearTimeout(timeoutId);
    });

    return () => {
      clearTimeout(timeoutId);
      unsubscribe();
    };
  }, [syncWithFirestore, initializeCart]);

  const value: AuthContextType = {
    currentUser,
    signup,
    signin,
    googleSignin,
    logout,
    resetPassword,
    updateUserProfile
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #fdfbf7, #fef9f3)'
      }}>
        <div style={{
          padding: '1rem 2rem',
          borderRadius: '1rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          background: 'rgba(255,255,255,0.85)',
          fontSize: '1.1rem',
          fontWeight: 600,
          color: '#2d2416'
        }}>
          Loading app... please wait.
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};