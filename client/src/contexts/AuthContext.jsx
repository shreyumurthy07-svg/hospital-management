import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { auth } from '../config/firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile as fbUpdateProfile,
} from 'firebase/auth';
import { upsertDoctor, upsertPatient, getPatients, getDoctors } from '../data/demoData';

const AuthContext = createContext(null);

const STORAGE_KEY = 'mediconnect_session';
const ACCOUNTS_KEY = 'mediconnect_accounts';

// Pre-configured demo accounts
const DEFAULT_ACCOUNTS = [
  {
    id: 'patient-demo',
    email: 'patient@demo.com',
    password: 'patient123',
    name: 'Demo Patient',
    role: 'patient',
    phone: '+91 9876543210',
    city: 'Dharwad',
    bloodGroup: 'O+',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'doctor-demo',
    email: 'doctor@demo.com',
    password: 'doctor123',
    name: 'Dr. Demo Doctor',
    role: 'doctor',
    phone: '+91 9876543211',
    specialty: 'general',
    experience: 10,
    qualifications: 'MBBS, MD',
    licenseNumber: 'KMC-2015-40001',
    hospitalId: 'h1',
    consultationFee: 600,
    bio: 'Experienced physician providing primary care and specialist consultations.',
    verified: true,
    rating: 4.7,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'admin-demo',
    email: 'admin@demo.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    phone: '+91 9876543212',
    createdAt: new Date().toISOString(),
  },
];

function getStoredAccounts() {
  try {
    const stored = localStorage.getItem(ACCOUNTS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Ensure default accounts always exist and have full metadata
      const merged = parsed.map(acc => {
        const def = DEFAULT_ACCOUNTS.find(d => d.email === acc.email);
        return def ? { ...def, ...acc } : acc;
      });
      const emails = merged.map(a => a.email);
      DEFAULT_ACCOUNTS.forEach(def => {
        if (!emails.includes(def.email)) {
          merged.push(def);
        }
      });
      return merged;
    }
  } catch {
    // ignore
  }
  return [...DEFAULT_ACCOUNTS];
}

function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function getStoredSession() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // ignore
  }
  return null;
}

function saveSession(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function isDoctorApproved(acc) {
  if (!acc || acc.role !== 'doctor') return true;
  const docs = getDoctors();
  const matched = docs.find(
    (d) =>
      d.id === acc.id ||
      (acc.doctorId && d.id === acc.doctorId) ||
      (acc.email && d.email && d.email.toLowerCase() === acc.email.toLowerCase())
  );
  if (matched) return matched.verified === true;
  return acc.verified === true;
}

function isPatientActive(acc) {
  if (!acc || acc.role !== 'patient') return true;
  if (acc.status === 'suspended') return false;
  const patients = getPatients();
  const matched = patients.find(
    (p) =>
      p.id === acc.id ||
      (acc.email && p.email && p.email.toLowerCase() === acc.email.toLowerCase())
  );
  if (matched) return matched.status !== 'suspended';
  return true;
}

function isFirebaseConfigured() {
  try {
    const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
    return apiKey && apiKey !== 'demo-api-key' && apiKey.length > 10;
  } catch {
    return false;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usingFirebase, setUsingFirebase] = useState(false);

  // Initialize – restore session
  useEffect(() => {
    let unsubscribe = null;

    if (isFirebaseConfigured()) {
      setUsingFirebase(true);
      unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          // Attempt to load role from localStorage (demo data merge)
          const session = getStoredSession();
          const userData = {
            id: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || session?.name || 'User',
            role: session?.role || 'patient',
            phone: session?.phone || '',
          };
          setUser(userData);
          setRole(userData.role);
          setIsAuthenticated(true);
          saveSession(userData);
        } else {
          setUser(null);
          setRole(null);
          setIsAuthenticated(false);
          saveSession(null);
        }
        setLoading(false);
      });
    } else {
      // Demo / local mode — check for existing session
      const session = getStoredSession();
      if (session) {
        if (session.role === 'doctor' && !isDoctorApproved(session)) {
          saveSession(null);
        } else if (session.role === 'patient' && !isPatientActive(session)) {
          saveSession(null);
        } else if (session.role === 'patient') {
          const pat = getPatients().find(
            (p) => p.id === session.id || p.email?.toLowerCase() === session.email?.toLowerCase()
          );
          const synced = pat
            ? { ...session, name: pat.name, phone: pat.phone, city: pat.city, bloodGroup: pat.bloodGroup, status: pat.status }
            : session;
          setUser(synced);
          setRole(synced.role);
          setIsAuthenticated(true);
          saveSession(synced);
        } else {
          setUser(session);
          setRole(session.role);
          setIsAuthenticated(true);
        }
      }
      setLoading(false);
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // ---------- LOGIN ----------
  const login = useCallback(async (email, password, expectedRole = null) => {
    const emailLower = email.toLowerCase().trim();
    const roleLabel = (r) => (r ? r.charAt(0).toUpperCase() + r.slice(1) : 'User');

    // Try Firebase first
    if (usingFirebase) {
      try {
        const cred = await signInWithEmailAndPassword(auth, emailLower, password);
        const accounts = getStoredAccounts();
        const storedAcc = accounts.find(a => a.email.toLowerCase() === emailLower);
        const session = getStoredSession();
        const actualRole = storedAcc?.role || session?.role || 'patient';

        if (expectedRole && actualRole !== expectedRole) {
          await signOut(auth).catch(() => {});
          throw new Error(
            `This account is registered as a ${roleLabel(actualRole)}. Please sign in from the ${roleLabel(actualRole)} login portal.`
          );
        }

        if (actualRole === 'doctor' && !isDoctorApproved({ ...(storedAcc || {}), role: 'doctor', email: emailLower })) {
          await signOut(auth).catch(() => {});
          throw new Error(
            'Your doctor account is pending Admin approval. You can log in once the Admin verifies your Medical License Number.'
          );
        }

        if (actualRole === 'patient' && !isPatientActive({ ...(storedAcc || {}), role: 'patient', email: emailLower })) {
          await signOut(auth).catch(() => {});
          throw new Error(
            'Your patient account has been suspended by an administrator. Please contact support to reactivate it.'
          );
        }

        const { password: _storedPw, ...safeStored } = storedAcc || {};
        const userData = {
          ...safeStored,
          id: cred.user.uid,
          email: cred.user.email,
          name: cred.user.displayName || storedAcc?.name || 'User',
          role: actualRole,
          phone: storedAcc?.phone || session?.phone || '',
        };
        setUser(userData);
        setRole(userData.role);
        setIsAuthenticated(true);
        saveSession(userData);
        return userData;
      } catch (fbErr) {
        if (
          fbErr.message?.includes('login portal') ||
          fbErr.message?.includes('Admin approval') ||
          fbErr.message?.includes('suspended')
        ) {
          throw fbErr;
        }
        console.warn('Firebase login failed, falling back to demo mode:', fbErr.message);
      }
    }

    // Demo / local mode
    const accounts = getStoredAccounts();
    const account = accounts.find(
      a => a.email.toLowerCase() === emailLower && a.password === password
    );

    if (!account) {
      throw new Error('Invalid email or password. Please try again.');
    }

    if (expectedRole && account.role !== expectedRole) {
      throw new Error(
        `This account is registered as a ${roleLabel(account.role)}. Please sign in from the ${roleLabel(account.role)} login portal.`
      );
    }

    if (account.role === 'doctor' && !isDoctorApproved(account)) {
      throw new Error(
        'Your doctor account is pending Admin approval. You can log in once the Admin verifies your Medical License Number.'
      );
    }

    if (account.role === 'patient' && !isPatientActive(account)) {
      throw new Error(
        'Your patient account has been suspended by an administrator. Please contact support to reactivate it.'
      );
    }

    const docs = getDoctors();
    const docRecord =
      account.role === 'doctor'
        ? docs.find(
            (d) =>
              d.id === account.id ||
              (account.doctorId && d.id === account.doctorId) ||
              (account.email && d.email?.toLowerCase() === account.email.toLowerCase())
          )
        : null;

    const patRecord =
      account.role === 'patient'
        ? getPatients().find(
            (p) =>
              p.id === account.id ||
              (account.email && p.email?.toLowerCase() === account.email.toLowerCase())
          )
        : null;

    const { password: _pw, ...userData } = {
      ...account,
      ...(docRecord ? { verified: docRecord.verified } : {}),
      ...(patRecord ? { name: patRecord.name, phone: patRecord.phone, city: patRecord.city, bloodGroup: patRecord.bloodGroup, status: patRecord.status } : {}),
    };
    setUser(userData);
    setRole(userData.role);
    setIsAuthenticated(true);
    saveSession(userData);
    return userData;
  }, [usingFirebase]);

  // ---------- REGISTER ----------
  const register = useCallback(async (userData) => {
    const emailLower = userData.email.toLowerCase().trim();
    const allowedRoles = ['patient', 'doctor', 'admin'];
    const selectedRole = allowedRoles.includes(userData.role) ? userData.role : 'patient';

    // Check if email already exists in demo accounts
    const accounts = getStoredAccounts();
    if (accounts.find(a => a.email.toLowerCase() === emailLower)) {
      throw new Error('An account with this email already exists.');
    }

    const prefix = selectedRole === 'doctor' ? 'doc' : selectedRole === 'admin' ? 'admin' : 'user';
    const newUser = {
      id: `${prefix}-${Date.now()}`,
      email: emailLower,
      password: userData.password,
      name: userData.name,
      role: selectedRole,
      phone: userData.phone || '',
      ...(selectedRole === 'doctor' && {
        specialty: userData.specialty || 'general',
        qualifications: userData.qualifications || 'MBBS',
        licenseNumber: userData.licenseNumber || '',
        experience: Number(userData.experience) || 0,
        hospitalId: userData.hospitalId || 'h1',
        consultationFee: Number(userData.consultationFee) || 500,
        bio: userData.bio || 'Specialist doctor on MediConnect.',
        verified: false,
        rating: 4.8,
      }),
      ...(selectedRole === 'admin' && {
        department: userData.department || 'Hospital Administration',
      }),
      ...(selectedRole === 'patient' && {
        city: userData.city || 'Dharwad',
        bloodGroup: userData.bloodGroup || 'O+',
        status: 'active',
      }),
      createdAt: new Date().toISOString(),
    };

    // Try Firebase first
    if (usingFirebase) {
      try {
        const cred = await createUserWithEmailAndPassword(auth, emailLower, userData.password);
        await fbUpdateProfile(cred.user, { displayName: userData.name });
        newUser.id = cred.user.uid;
        if (selectedRole === 'doctor') {
          await signOut(auth).catch(() => {});
        }
      } catch (fbErr) {
        console.warn('Firebase registration failed, using demo mode:', fbErr.message);
      }
    }

    if (selectedRole === 'doctor') {
      newUser.doctorId = newUser.id;
    }

    // Save to local accounts
    accounts.push(newUser);
    saveAccounts(accounts);

    // Sync into shared doctor / patient store
    if (selectedRole === 'doctor') {
      upsertDoctor(newUser);
      setUser(null);
      setRole(null);
      setIsAuthenticated(false);
      saveSession(null);
      const { password: _pw, ...pendingUser } = newUser;
      return { ...pendingUser, pendingApproval: true };
    }

    if (selectedRole === 'patient') {
      upsertPatient(newUser);
    }

    const { password: _pw, ...sessionData } = newUser;
    setUser(sessionData);
    setRole(sessionData.role);
    setIsAuthenticated(true);
    saveSession(sessionData);
    return sessionData;
  }, [usingFirebase]);

  // ---------- LOGOUT ----------
  const logout = useCallback(async () => {
    if (usingFirebase) {
      try {
        await signOut(auth);
      } catch {
        // ignore Firebase sign-out errors
      }
    }
    setUser(null);
    setRole(null);
    setIsAuthenticated(false);
    saveSession(null);
  }, [usingFirebase]);

  // ---------- UPDATE PROFILE ----------
  const updateProfile = useCallback(async (data) => {
    if (!user) throw new Error('Not authenticated');

    const updatedUser = { ...user, ...data };

    // Never allow changing role through this method
    updatedUser.role = user.role;

    // Update in stored accounts
    const accounts = getStoredAccounts();
    const idx = accounts.findIndex(a => a.id === user.id || a.email === user.email);
    if (idx !== -1) {
      accounts[idx] = { ...accounts[idx], ...data, role: user.role };
      saveAccounts(accounts);
    }

    // Update Firebase display name if applicable
    if (usingFirebase && auth.currentUser && data.name) {
      try {
        await fbUpdateProfile(auth.currentUser, { displayName: data.name });
      } catch {
        // ignore
      }
    }

    // Sync updated doctor / patient details to shared stores
    if (updatedUser.role === 'doctor') {
      upsertDoctor(updatedUser);
    } else if (updatedUser.role === 'patient') {
      upsertPatient(updatedUser);
    }

    setUser(updatedUser);
    saveSession(updatedUser);
    return updatedUser;
  }, [user, usingFirebase]);

  const value = {
    user,
    role,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
