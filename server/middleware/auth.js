// ============================================================
// MediConnect — Authentication Middleware
// Verifies Bearer tokens via Firebase Admin in production
// or via simple JWT in demo mode.
// ============================================================

import jwt from 'jsonwebtoken';
import { admin, firebaseConfigured } from '../config/firebase-admin.js';

const JWT_SECRET = process.env.JWT_SECRET || 'mediconnect-dev-secret-change-this';

/**
 * Middleware that authenticates requests using a Bearer token.
 * Attaches { uid, email, role, name } to req.user on success.
 */
export function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.',
    });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Invalid token format.',
    });
  }

  // Production mode: verify Firebase ID token
  if (firebaseConfigured) {
    admin
      .auth()
      .verifyIdToken(token)
      .then((decodedToken) => {
        req.user = {
          uid: decodedToken.uid,
          email: decodedToken.email || '',
          role: decodedToken.role || 'patient',
          name: decodedToken.name || '',
        };
        next();
      })
      .catch(() => {
        // Fall back to JWT verification (allows demo tokens even when Firebase is set up)
        verifyJWT(token, req, res, next);
      });
  } else {
    // Demo mode: decode a simple JWT token
    verifyJWT(token, req, res, next);
  }
}

/**
 * Verify a locally-issued JWT token.
 */
function verifyJWT(token, req, res, next) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = {
      uid: decoded.uid,
      email: decoded.email || '',
      role: decoded.role || 'patient',
      name: decoded.name || '',
    };
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token.',
    });
  }
}

export default authenticateToken;
