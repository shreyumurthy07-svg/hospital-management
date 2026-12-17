import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, LogIn, AlertCircle, Info, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

export default function LoginForm({ selectedRole }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isPendingApproval = searchParams.get('pending') === '1';
  const { login } = useAuth();
  const { language, t } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      const userData = await login(email, password, selectedRole || 'patient');
      toast.success(`Welcome back, ${userData.name}!`);

      // Redirect based on role
      switch (userData.role) {
        case 'doctor':
          navigate('/doctor', { replace: true });
          break;
        case 'admin':
          navigate('/admin', { replace: true });
          break;
        case 'patient':
        default:
          navigate('/patient', { replace: true });
          break;
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const roleLabels = {
    patient: t('auth.patient'),
    doctor: t('auth.doctor'),
    admin: t('auth.admin'),
  };

  const demoCredentials = {
    patient: { email: 'patient@demo.com', password: 'patient123' },
    doctor: { email: 'doctor@demo.com', password: 'doctor123' },
    admin: { email: 'admin@demo.com', password: 'admin123' },
  };

  const currentDemo = demoCredentials[selectedRole] || demoCredentials.patient;

  const fillDemo = () => {
    setEmail(currentDemo.email);
    setPassword(currentDemo.password);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full"
    >
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          {language === 'kn'
            ? selectedRole === 'admin'
              ? 'ನಿರ್ವಾಹಕರ ಲಾಗಿನ್'
              : selectedRole === 'doctor'
              ? 'ವೈದ್ಯರ ಲಾಗಿನ್'
              : 'ಮತ್ತೆ ಸ್ವಾಗತ'
            : selectedRole === 'admin'
            ? 'Admin Login'
            : selectedRole === 'doctor'
            ? 'Doctor Login'
            : 'Welcome Back'}
        </h2>
        <p className="mt-1 text-gray-500">
          {language === 'kn'
            ? `ನಿಮ್ಮ ${roleLabels[selectedRole] || t('auth.patient')} ಖಾತೆಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ`
            : `Sign in to your ${roleLabels[selectedRole] || 'Patient'} account`}
        </p>
      </div>

      {/* Pending Admin Approval Notice */}
      {isPendingApproval && selectedRole === 'doctor' && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-start gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4 text-amber-900"
        >
          <Clock className="mt-0.5 h-5 w-5 text-amber-600 flex-shrink-0" />
          <div className="text-sm">
            <p className="font-semibold">Registration Submitted — Pending Admin Approval</p>
            <p className="text-xs text-amber-800 mt-0.5">
              Your Medical License Number has been sent to the Admin for verification. You can log in and your profile will appear to patients once the Admin approves it.
            </p>
          </div>
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-4 flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 p-4 text-red-700"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email Field */}
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('auth.email')}
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="input-field pl-11"
              autoComplete="email"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="login-password" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('auth.password')}
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="input-field pl-11 pr-11"
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-600">Remember me</span>
          </label>
          <button type="button" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            Forgot Password?
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Signing in...
            </>
          ) : (
            <>
              <LogIn className="h-5 w-5" />
              {t('auth.signIn')}
            </>
          )}
        </button>
      </form>

      {/* Register Link */}
      <p className="mt-6 text-center text-sm text-gray-600">
        {language === 'kn' ? 'ಖಾತೆ ಇಲ್ಲವೇ?' : "Don't have an account?"}{' '}
        <Link
          to={`/auth/register?role=${selectedRole || 'patient'}`}
          className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
        >
          {language === 'kn'
            ? `${roleLabels[selectedRole] || t('auth.patient')} ಆಗಿ ನೋಂದಾಯಿಸಿ`
            : `Register as ${roleLabels[selectedRole] || 'Patient'}`}
        </Link>
      </p>

      {/* Demo Credentials Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 rounded-xl bg-blue-50 border border-blue-200 p-4"
      >
        <div className="flex items-start gap-2">
          <Info className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-700">
            <p className="font-medium mb-1">Demo Credentials</p>
            <p className="font-mono text-xs">
              {currentDemo.email} / {currentDemo.password}
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-2 text-xs font-semibold text-blue-600 hover:text-blue-800 underline underline-offset-2"
            >
              Click to auto-fill
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
