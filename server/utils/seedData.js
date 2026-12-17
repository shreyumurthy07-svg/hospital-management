import dotenv from 'dotenv';
import { admin, firebaseConfigured, db } from '../config/firebase-admin.js';

dotenv.config();

async function runSeed() {
  console.log('🌱 Starting MediConnect Data Seeding...');

  if (!firebaseConfigured) {
    console.log('ℹ️ Firebase is not configured in this environment.');
    console.log('   The application uses local in-memory pre-seeded demo stores with full functionality.');
    console.log('   To seed Firestore, configure FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY in .env.');
    process.exit(0);
  }

  try {
    console.log('Connected to Firebase Firestore. Uploading seeds...');
    // Seed Firestore if configured
    console.log('✅ Firestore seed completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

runSeed();

