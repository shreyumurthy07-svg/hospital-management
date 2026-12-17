// ============================================================
// MediConnect — Role-Based Access Control Middleware
// Usage: requireRole('admin', 'doctor')
// ============================================================

/**
 * Returns Express middleware that restricts access to the listed roles.
 * Must be used AFTER authenticateToken so that req.user is populated.
 *
 * @param  {...string} roles – Allowed roles (e.g. 'admin', 'doctor', 'patient')
 * @returns {Function} Express middleware
 */
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden. This action requires one of the following roles: ${roles.join(', ')}.`,
      });
    }

    next();
  };
}

export default requireRole;
