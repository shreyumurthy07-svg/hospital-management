import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Search, Users, CalendarCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const steps = [
  {
    icon: MapPin,
    titleKey: 'how.step1Title',
    descKey: 'how.step1Desc',
    color: 'primary',
  },
  {
    icon: Search,
    titleKey: 'how.step2Title',
    descKey: 'how.step2Desc',
    color: 'secondary',
  },
  {
    icon: Users,
    titleKey: 'how.step3Title',
    descKey: 'how.step3Desc',
    color: 'accent',
  },
  {
    icon: CalendarCheck,
    titleKey: 'how.step4Title',
    descKey: 'how.step4Desc',
    color: 'primary',
  },
];

const colorClasses = {
  primary: {
    bg: 'bg-primary/10',
    text: 'text-primary',
    border: 'border-primary/20',
    badge: 'bg-primary text-white',
    glow: 'shadow-primary/20',
  },
  secondary: {
    bg: 'bg-secondary/10',
    text: 'text-secondary',
    border: 'border-secondary/20',
    badge: 'bg-secondary text-white',
    glow: 'shadow-secondary/20',
  },
  accent: {
    bg: 'bg-accent/10',
    text: 'text-accent',
    border: 'border-accent/20',
    badge: 'bg-accent text-white',
    glow: 'shadow-accent/20',
  },
};

function StepCard({ step, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const colors = colorClasses[step.color];
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative"
    >
      {/* Connector line for desktop */}
      {index < steps.length - 1 && (
        <div className="hidden lg:block absolute top-14 left-full w-full z-0">
          <div className="flex items-center justify-center w-full px-2">
            <div className="w-full border-t-2 border-dashed border-gray-200 relative">
              <ArrowRight className="absolute -right-3 -top-3 w-6 h-6 text-gray-300" />
            </div>
          </div>
        </div>
      )}

      {/* Connector line for mobile */}
      {index < steps.length - 1 && (
        <div className="lg:hidden flex justify-center my-4">
          <div className="h-8 border-l-2 border-dashed border-gray-200" />
        </div>
      )}

      <div className={`card card-hover relative p-6 sm:p-8 text-center border ${colors.border} group`}>
        {/* Step number badge */}
        <div className={`absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full ${colors.badge} flex items-center justify-center text-sm font-bold shadow-lg ${colors.glow}`}>
          {index + 1}
        </div>

        {/* Icon */}
        <div className={`w-16 h-16 mx-auto rounded-2xl ${colors.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`w-8 h-8 ${colors.text}`} />
        </div>

        {/* Content */}
        <h3 className="text-lg font-display font-semibold text-gray-900 mb-3">
          {step.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function HowItWorks() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });
  const { language, t } = useLanguage();

  const translatedSteps = steps.map((step) => ({
    ...step,
    title: t(step.titleKey),
    description: t(step.descKey),
  }));

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            {t('how.badge')}
          </span>
          <h2 className="section-title">
            {language === 'kn' ? (
              <>
                <span className="gradient-text">ಮೆಡಿಕನೆಕ್ಟ್</span> ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ
              </>
            ) : (
              <>
                {t('how.titleStart')} <span className="gradient-text">MediConnect</span> {t('how.titleEnd')}
              </>
            )}
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            {t('how.subtitle')}
          </p>
        </motion.div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-0 lg:px-4">
          {translatedSteps.map((step, i) => (
            <StepCard key={i} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
