import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff,
  UserPlus,
  AlertCircle,
  Check,
  X,
  Stethoscope,
  Award,
  Building2,
  Briefcase,
  ShieldCheck,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { isValidEmail, isValidPhone } from '../../utils/helpers';
import { getSpecialties, getHospitals } from '../../data/demoData';
import { specialtyLabelsKn } from '../../utils/translations';

const roleMeta = {
  patient: {
    title: 'Create Patient Account',
    subtitle: 'Join MediConnect to book appointments and manage your health',
    redirect: '/patient',
  },
  doctor: {
    title: 'Doctor Registration',
    subtitle: 'Register as a specialist doctor to manage patients & schedules',
    redirect: '/doctor',
  },
  admin: {
    title: 'Admin Registration',
    subtitle: 'Create an administrator account for hospital & platform management',
    redirect: '/admin',
  },
};

export default function RegisterForm({ selectedRole = 'patient' }) {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { language, t } = useLanguage();
  const role = ['patient', 'doctor', 'admin'].includes(selectedRole) ? selectedRole : 'patient';
  const meta = roleMeta[role];
  const specialtiesList = useMemo(() => getSpecialties(), []);
  const hospitalsList = useMemo(() => getHospitals(), []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    specialty: specialtiesList[0]?.id || 'general',
    qualifications: '',
    licenseNumber: '',
    experience: '',
    hospitalId: hospitalsList[0]?.id || 'h1',
    department: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError('');
  };

  // Password strength checks
  const passwordChecks = useMemo(() => {
    const pw = formData.password;
    return {
      minLength: pw.length >= 6,
      hasNumber: /\d/.test(pw),
      hasUppercase: /[A-Z]/.test(pw),
    };
  }, [formData.password]);

  const passwordStrength = useMemo(() => {
    const passed = Object.values(passwordChecks).filter(Boolean).length;
    if (passed === 0) return { level: 0, label: '', color: '' };
    if (passed === 1) return { level: 1, label: 'Weak', color: 'bg-red-500' };
    if (passed === 2) return { level: 2, label: 'Fair', color: 'bg-yellow-500' };
    return { level: 3, label: 'Strong', color: 'bg-green-500' };
  }, [passwordChecks]);

  const validate = () => {
    if (!formData.name.trim()) return 'Please enter your full name.';
    if (formData.name.trim().length < 2) return 'Name must be at least 2 characters.';
    if (!formData.phone.trim()) return 'Please enter your mobile number.';
    if (!isValidPhone(formData.phone)) return 'Please enter a valid Indian mobile number.';
    if (!formData.email.trim()) return 'Please enter your email address.';
    if (!isValidEmail(formData.email)) return 'Please enter a valid email address.';
    if (role === 'doctor' && !formData.qualifications.trim()) {
      return 'Please enter your medical qualifications (e.g., MBBS, MD).';
    }
    if (role === 'doctor' && (!formData.licenseNumber.trim() || formData.licenseNumber.trim().length < 4)) {
      return 'Please enter a valid Medical License Number (e.g., KMC-2024-12345).';
    }
    if (!formData.password) return 'Please enter a password.';
    if (!passwordChecks.minLength) return 'Password must be at least 6 characters.';
    if (formData.password !== formData.confirmPassword) return 'Passwords do not match.';
    if (!acceptedTerms) return 'Please accept the terms and conditions.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const res = await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        phone: formData.phone.trim(),
        role,
        ...(role === 'doctor' && {
          specialty: formData.specialty,
          qualifications: formData.qualifications.trim(),
          licenseNumber: formData.licenseNumber.trim().toUpperCase(),
          experience: formData.experience || 0,
          hospitalId: formData.hospitalId,
        }),
        ...(role === 'admin' && {
          department: formData.department.trim() || 'Hospital Administration',
        }),
      });
      if (res?.pendingApproval) {
        toast.success('Registration submitted! Waiting for Admin verification of your License Number.');
        navigate('/auth/login?role=doctor&pending=1', { replace: true });
      } else {
        toast.success('Account created successfully! Welcome to MediConnect.');
        navigate(meta.redirect, { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const PasswordCheckItem = ({ passed, label }) => (
    <div className={`flex items-center gap-1.5 text-xs ${passed ? 'text-green-600' : 'text-gray-400'}`}>
      {passed ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
      <span>{label}</span>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full"
    >
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900">{meta.title}</h2>
        <p className="mt-1 text-gray-500 text-sm">{meta.subtitle}</p>
      </div>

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

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label htmlFor="reg-name" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('auth.fullName')}
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              id="reg-name"
              type="text"
              value={formData.name}
              onChange={handleChange('name')}
              placeholder="Enter your full name"
              className="input-field pl-11"
              autoComplete="name"
              required
            />
          </div>
        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor="reg-phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('auth.mobile')}
          </label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              id="reg-phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange('phone')}
              placeholder="+91 9876543210"
              className="input-field pl-11"
              autoComplete="tel"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('auth.email')}
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              id="reg-email"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              placeholder="Enter your email"
              className="input-field pl-11"
              autoComplete="email"
              required
            />
          </div>
        </div>

        {/* Doctor-specific fields */}
        {role === 'doctor' && (
          <div className="space-y-4 rounded-xl bg-blue-50/60 border border-blue-100 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Doctor Credentials
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="reg-specialty" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Specialty
                </label>
                <div className="relative">
                  <Stethoscope className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <select
                    id="reg-specialty"
                    value={formData.specialty}
                    onChange={handleChange('specialty')}
                    className="input-field pl-10 text-sm"
                  >
                    {specialtiesList.map((sp) => (
                      <option key={sp.id} value={sp.id}>
                        {language === 'kn' && specialtyLabelsKn[sp.id] ? specialtyLabelsKn[sp.id] : sp.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="reg-experience" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Experience (Years)
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    id="reg-experience"
                    type="number"
                    min="0"
                    max="70"
                    value={formData.experience}
                    onChange={handleChange('experience')}
                    placeholder="e.g. 8"
                    className="input-field pl-10 text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="reg-qualifications" className="block text-sm font-medium text-gray-700 mb-1.5">
                Qualifications
              </label>
              <div className="relative">
                <Award className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  id="reg-qualifications"
                  type="text"
                  value={formData.qualifications}
                  onChange={handleChange('qualifications')}
                  placeholder="e.g. MBBS, MD (Cardiology)"
                  className="input-field pl-10 text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-license" className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('auth.licenseNumber')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <ShieldCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  id="reg-license"
                  type="text"
                  value={formData.licenseNumber}
                  onChange={handleChange('licenseNumber')}
                  placeholder="e.g. KMC-2024-12345"
                  className="input-field pl-10 text-sm uppercase"
                  required
                />
              </div>
              <p className="mt-1 text-[11px] text-blue-700">
                Required by Admin to verify your medical registration &amp; documents.
              </p>
            </div>

            <div>
              <label htmlFor="reg-hospital" className="block text-sm font-medium text-gray-700 mb-1.5">
                Affiliated Hospital
              </label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  id="reg-hospital"
                  value={formData.hospitalId}
                  onChange={handleChange('hospitalId')}
                  className="input-field pl-10 text-sm"
                >
                  {hospitalsList.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.city})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Admin-specific fields */}
        {role === 'admin' && (
          <div className="rounded-xl bg-purple-50/60 border border-purple-100 p-4">
            <label htmlFor="reg-department" className="block text-sm font-medium text-gray-700 mb-1.5">
              Hospital / Department Name
            </label>
            <div className="relative">
              <ShieldCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                id="reg-department"
                type="text"
                value={formData.department}
                onChange={handleChange('department')}
                placeholder="e.g. City Care Hospital Admin"
                className="input-field pl-10 text-sm"
              />
            </div>
          </div>
        )}

        {/* Password */}
        <div>
          <label htmlFor="reg-password" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('auth.password')}
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange('password')}
              placeholder="Create a password"
              className="input-field pl-11 pr-11"
              autoComplete="new-password"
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

          {/* Password Strength Indicator */}
          {formData.password.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-2 space-y-2"
            >
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${passwordStrength.color}`}
                    style={{ width: `${(passwordStrength.level / 3) * 100}%` }}
                  />
                </div>
                {passwordStrength.label && (
                  <span className={`text-xs font-medium ${
                    passwordStrength.level === 1 ? 'text-red-500' :
                    passwordStrength.level === 2 ? 'text-yellow-500' :
                    'text-green-500'
                  }`}>
                    {passwordStrength.label}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-3">
                <PasswordCheckItem passed={passwordChecks.minLength} label="Min 6 characters" />
                <PasswordCheckItem passed={passwordChecks.hasNumber} label="Has a number" />
                <PasswordCheckItem passed={passwordChecks.hasUppercase} label="Has uppercase" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label htmlFor="reg-confirm" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('auth.confirmPassword')}
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              id="reg-confirm"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange('confirmPassword')}
              placeholder="Confirm your password"
              className="input-field pl-11 pr-11"
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {formData.confirmPassword && formData.password !== formData.confirmPassword && (
            <p className="mt-1 text-xs text-red-500">Passwords do not match</p>
          )}
        </div>

        {/* Terms & Conditions */}
        <div>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-600">
              I agree to the{' '}
              <button type="button" className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2">
                Terms of Service
              </button>{' '}
              and{' '}
              <button type="button" className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2">
                Privacy Policy
              </button>
            </span>
          </label>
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
              Creating Account...
            </>
          ) : (
            <>
              <UserPlus className="h-5 w-5" />
              {t('auth.createAccount')}
            </>
          )}
        </button>
      </form>

      {/* Login Link */}
      <p className="mt-6 text-center text-sm text-gray-600">
        {language === 'kn' ? 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?' : 'Already have an account?'}{' '}
        <Link
          to={`/auth/login?role=${role}`}
          className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
        >
          {t('auth.signIn')}
        </Link>
      </p>
    </motion.div>
  );
}
