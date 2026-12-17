// ============================================================
// MediConnect — Firebase Admin SDK Configuration
// Initializes Firebase Admin for server-side auth & Firestore.
// Falls back to a safe mock when credentials are not provided.
// ============================================================

import admin from 'firebase-admin';

let db = null;
let firebaseConfigured = false;

try {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (projectId && clientEmail && privateKey) {
    admin.initializeApp({
      credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
      databaseURL: `https://${projectId}.firebaseio.com`,
    });

    db = admin.firestore();
    firebaseConfigured = true;
    console.log('✅ Firebase Admin initialized successfully');
  } else {
    console.warn(
      '⚠️  Firebase credentials not found in environment variables.\n' +
      '   Running in DEMO mode with in-memory data stores.\n' +
      '   Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY to enable Firebase.'
    );
  }
} catch (error) {
  console.warn('⚠️  Firebase Admin initialization failed:', error.message);
  console.warn('   Continuing in DEMO mode with in-memory data stores.');
}

export { admin, db, firebaseConfigured };
export default admin;
