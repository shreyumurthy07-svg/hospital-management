import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

function MedicalIllustration() {
  return (
    <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Background circle */}
      <circle cx="250" cy="250" r="200" fill="url(#bgGrad)" opacity="0.12" />
      <circle cx="250" cy="250" r="160" fill="url(#bgGrad2)" opacity="0.08" />

      {/* Stethoscope */}
      <motion.g
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        <path
          d="M200 180 C200 140, 240 120, 260 140 C280 120, 320 140, 320 180 L320 260 C320 300, 290 330, 260 330 C230 330, 200 300, 200 260 Z"
          stroke="#279d74"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="260" cy="340" r="16" fill="#279d74" opacity="0.9" />
        <circle cx="260" cy="340" r="8" fill="white" />
        <path d="M200 180 L200 160 C200 140, 180 130, 180 150 L180 180" stroke="#279d74" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M320 180 L320 160 C320 140, 340 130, 340 150 L340 180" stroke="#279d74" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="180" cy="182" r="6" fill="#279d74" />
        <circle cx="340" cy="182" r="6" fill="#279d74" />
      </motion.g>

      {/* Medical cross */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <rect x="110" y="100" width="50" height="50" rx="8" fill="#3b82f6" opacity="0.15" />
        <rect x="125" y="110" width="20" height="6" rx="2" fill="#3b82f6" />
        <rect x="132" y="103" width="6" height="20" rx="2" fill="#3b82f6" />
      </motion.g>

      {/* Heart */}
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <path
          d="M380 130 C375 115, 355 110, 350 125 C345 110, 325 115, 320 130 C320 150, 350 170, 350 170 C350 170, 380 150, 380 130Z"
          fill="#ef4444"
          opacity="0.2"
        />
        <path
          d="M370 135 C367 125, 357 122, 353 132 C349 122, 339 125, 336 135 C336 148, 353 158, 353 158 C353 158, 370 148, 370 135Z"
          fill="#ef4444"
          opacity="0.6"
        />
      </motion.g>

      {/* Abstract shapes */}
      <motion.circle
        cx="140" cy="300"
        r="30"
        fill="#14b8a6"
        opacity="0.12"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="400" cy="250"
        r="20"
        fill="#3b82f6"
        opacity="0.15"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      <motion.rect
        x="360" y="350"
        width="40" height="40"
        rx="10"
        fill="#279d74"
        opacity="0.1"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Dots pattern */}
      {[
        [120, 200], [130, 220], [140, 240],
        [380, 160], [390, 180], [400, 200],
        [160, 370], [180, 380], [200, 390],
      ].map(([cx, cy], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r="3"
          fill="#279d74"
          opacity="0.25"
          animate={{ opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      {/* Pulse lines */}
      <motion.path
        d="M160 400 L200 400 L210 380 L220 420 L230 390 L240 410 L250 400 L340 400"
        stroke="#279d74"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ delay: 1, duration: 1.5 }}
      />

      <defs>
        <linearGradient id="bgGrad" x1="50" y1="50" x2="450" y2="450">
          <stop offset="0%" stopColor="#279d74" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <linearGradient id="bgGrad2" x1="100" y1="100" x2="400" y2="400">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FloatingBadge({ children, className, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function HeroSection() {
  const { t } = useLanguage();
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              {t('hero.badge')}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-gray-900 leading-tight tracking-tight"
            >
              {t('hero.titlePart1')}{' '}
              <span className="gradient-text">{t('hero.titleSpecialty')}</span>.
              <br />
              {t('hero.titlePart2')}{' '}
              <span className="gradient-text">{t('hero.titleYou')}</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="btn-primary text-base px-8 py-3.5 shadow-md opacity-60 cursor-not-allowed pointer-events-none text-center"
              >
                {t('hero.findSpecialist')}
                <ArrowRight className="w-5 h-5 ml-2 inline" />
              </button>
              <Link
                to="/auth/register"
                className="btn-accent text-base px-8 py-3.5 shadow-md hover:shadow-lg transition-shadow text-center"
              >
                {t('hero.getStarted')}
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-12 flex flex-wrap gap-8"
            >
              {[
                { value: '500+', label: t('hero.statDoctors') },
                { value: '150+', label: t('hero.statHospitals') },
                { value: '50k+', label: t('hero.statAppointments') },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-display font-bold text-gray-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Illustration Side */}
          <div className="order-1 lg:order-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative max-w-md mx-auto lg:max-w-none"
            >
              <MedicalIllustration />

              {/* Floating badges */}
              <FloatingBadge
                className="absolute top-8 right-4 sm:right-8"
                delay={0.8}
              >
                <div className="bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{t('hero.badgeVerifiedTitle')}</div>
                    <div className="text-xs text-gray-500">{t('hero.badgeVerifiedSub')}</div>
                  </div>
                </div>
              </FloatingBadge>

              <FloatingBadge
                className="absolute bottom-16 left-0 sm:left-4"
                delay={1.2}
              >
                <div className="bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{t('hero.badgeBookingTitle')}</div>
                    <div className="text-xs text-gray-500">{t('hero.badgeBookingSub')}</div>
                  </div>
                </div>
              </FloatingBadge>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
