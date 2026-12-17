import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Building2, Calendar, Video, MessageSquare, Bell } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const features = [
  {
    icon: MapPin,
    titleKey: 'feat.1Title',
    descKey: 'feat.1Desc',
    color: 'primary',
  },
  {
    icon: Building2,
    titleKey: 'feat.2Title',
    descKey: 'feat.2Desc',
    color: 'secondary',
  },
  {
    icon: Calendar,
    titleKey: 'feat.3Title',
    descKey: 'feat.3Desc',
    color: 'accent',
  },
  {
    icon: Video,
    titleKey: 'feat.4Title',
    descKey: 'feat.4Desc',
    color: 'primary',
  },
  {
    icon: MessageSquare,
    titleKey: 'feat.5Title',
    descKey: 'feat.5Desc',
    color: 'secondary',
  },
  {
    icon: Bell,
    titleKey: 'feat.6Title',
    descKey: 'feat.6Desc',
    color: 'accent',
  },
];

const colorClasses = {
  primary: {
    bg: 'bg-primary/10',
    text: 'text-primary',
    hoverBorder: 'hover:border-primary/30',
  },
  secondary: {
    bg: 'bg-secondary/10',
    text: 'text-secondary',
    hoverBorder: 'hover:border-secondary/30',
  },
  accent: {
    bg: 'bg-accent/10',
    text: 'text-accent',
    hoverBorder: 'hover:border-accent/30',
  },
};

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const colors = colorClasses[feature.color];
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className={`card card-hover h-full p-6 sm:p-8 border border-gray-100 ${colors.hoverBorder} transition-colors group`}>
        {/* Icon */}
        <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`w-7 h-7 ${colors.text}`} />
        </div>

        {/* Content */}
        <h3 className="text-lg font-display font-semibold text-gray-900 mb-3">
          {feature.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Features() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });
  const { t } = useLanguage();

  const translatedFeatures = features.map((f) => ({
    ...f,
    title: t(f.titleKey),
    description: t(f.descKey),
  }));

  return (
    <section id="features" className="py-20 md:py-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            {t('feat.badge')}
          </span>
          <h2 className="section-title">
            {t('feat.titleStart')} <span className="gradient-text">{t('feat.titleEnd')}</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            {t('feat.subtitle')}
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {translatedFeatures.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
