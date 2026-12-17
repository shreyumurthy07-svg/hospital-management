import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Stethoscope, ShieldCheck, Heart, Activity, Languages } from 'lucide-react';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

const roleCards = [
  {
    id: 'patient',
    labelKey: 'auth.patient',
    description: 'Book appointments & manage health',
    icon: User,
    color: 'from-green-500 to-emerald-600',
    bgLight: 'bg-green-50 border-green-200',
    bgActive: 'bg-green-100 border-green-500 ring-2 ring-green-400',
    textColor: 'text-green-700',
  },
  {
    id: 'doctor',
    labelKey: 'auth.doctor',
    description: 'Manage patients & appointments',
    icon: Stethoscope,
    color: 'from-blue-500 to-cyan-600',
    bgLight: 'bg-blue-50 border-blue-200',
    bgActive: 'bg-blue-100 border-blue-500 ring-2 ring-blue-400',
    textColor: 'text-blue-700',
  },
  {
    id: 'admin',
    labelKey: 'auth.admin',
    description: 'Hospital administration',
    icon: ShieldCheck,
    color: 'from-purple-500 to-indigo-600',
    bgLight: 'bg-purple-50 border-purple-200',
    bgActive: 'bg-purple-100 border-purple-500 ring-2 ring-purple-400',
    textColor: 'text-purple-700',
  },
];

export default function AuthPage() {
  const { mode } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, role: userRole } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();

  const isRegister = mode === 'register';
  const roleParam = searchParams.get('role');
  const [allowSwitch] = useState(() => searchParams.get('switch') === '1');
  const [selectedRole, setSelectedRole] = useState(roleParam || 'patient');

  // Redirect if already authenticated (unless explicitly switching accounts via Login button)
  useEffect(() => {
    if (isAuthenticated && userRole && !allowSwitch) {
      const redirectMap = { patient: '/patient', doctor: '/doctor', admin: '/admin' };
      navigate(redirectMap[userRole] || '/patient', { replace: true });
    }
  }, [isAuthenticated, userRole, allowSwitch, navigate]);

  // Sync role from URL
  useEffect(() => {
    if (roleParam && ['patient', 'doctor', 'admin'].includes(roleParam)) {
      setSelectedRole(roleParam);
    }
  }, [roleParam]);

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    navigate(`/auth/${isRegister ? 'register' : 'login'}?role=${roleId}`, { replace: true });
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side — Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-8 lg:px-16 xl:px-24 py-8 bg-white overflow-y-auto">
        <div className="w-full max-w-md mx-auto">
          {/* Logo / Brand + Language Toggle */}
          <div className="mb-8 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-2xl font-bold"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-600 text-white text-lg">
                🏥
              </div>
              <span className="gradient-text">MediConnect</span>
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs sm:text-sm font-semibold text-gray-700 transition-colors"
              title={language === 'en' ? 'Switch to Kannada' : 'Switch to English'}
            >
              <Languages className="w-4 h-4 text-primary-600" />
              <span>{language === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>
          </div>

          {/* Role Selector (shown for both login and register) */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <p className="text-sm font-medium text-gray-500 mb-3">
              {isRegister ? t('auth.registerAs') : t('auth.signInAs')}
            </p>
            <div className="grid grid-cols-3 gap-3">
              {roleCards.map((rc) => {
                const Icon = rc.icon;
                const isActive = selectedRole === rc.id;
                return (
                  <button
                    key={rc.id}
                    type="button"
                    onClick={() => handleRoleSelect(rc.id)}
                    className={`relative flex flex-col items-center gap-1.5 rounded-xl border p-3 transition-all duration-200 ${
                      isActive ? rc.bgActive : `${rc.bgLight} hover:shadow-sm`
                    }`}
                  >
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${rc.color} text-white`}>
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className={`text-xs font-semibold ${isActive ? rc.textColor : 'text-gray-600'}`}>
                      {t(rc.labelKey)}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Tab Switcher (Login / Register) */}
          <div className="flex mb-6 rounded-xl bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => navigate(`/auth/login?role=${selectedRole}`)}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                !isRegister
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t('auth.signIn')}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/auth/register?role=${selectedRole}`)}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                isRegister
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t('auth.register')}
            </button>
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${isRegister ? 'register' : 'login'}-${selectedRole}`}
              initial={{ opacity: 0, x: isRegister ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRegister ? -20 : 20 }}
              transition={{ duration: 0.3 }}
            >
              {isRegister ? (
                <RegisterForm selectedRole={selectedRole} />
              ) : (
                <LoginForm selectedRole={selectedRole} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right Side — Decorative (hidden on mobile) */}
      <div className="hidden lg:flex lg:flex-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-accent-600" />

        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating Decorative Elements */}
        <div className="relative flex flex-col items-center justify-center p-12 text-white z-10">
          {/* Animated icons */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 left-16 h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center"
          >
            <Heart className="h-8 w-8 text-white/80" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-32 right-20 h-14 w-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center"
          >
            <Activity className="h-7 w-7 text-white/80" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute top-1/3 right-12 h-12 w-12 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center"
          >
            <Stethoscope className="h-6 w-6 text-white/80" />
          </motion.div>

          {/* Main content */}
          <div className="text-center max-w-lg">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 backdrop-blur-sm"
            >
              <span className="text-5xl">🏥</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl font-bold mb-4"
            >
              {t('auth.rightTitle1')}{' '}
              <span className="text-green-200">{t('auth.rightTitle2')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-white/80 leading-relaxed"
            >
              {t('auth.rightSubtitle')}
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-10 grid grid-cols-3 gap-6"
            >
              {[
                { label: t('menu.doctors'), value: '500+' },
                { label: t('menu.patients'), value: '10K+' },
                { label: t('menu.hospitals'), value: '50+' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-white/60 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
