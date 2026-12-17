import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { AlertCircle, MapPinOff, ShieldQuestion, Clock } from 'lucide-react';

const statements = [
  {
    headline: 'YOUR HEALTH DESERVES THE RIGHT EXPERT.',
    text: 'In many smaller cities and towns, access to specialist doctors is severely limited. Patients often face long wait times and uncertain availability, making timely healthcare a distant hope rather than a guaranteed right.',
    icon: AlertCircle,
    color: 'primary',
  },
  {
    headline: 'BETTER ACCESS. BETTER CARE. BETTER LIVES.',
    text: 'Families frequently travel hundreds of kilometers just for a single consultation with a specialist. The burden of long-distance travel, high costs, and lost workdays makes quality healthcare inaccessible for millions.',
    icon: MapPinOff,
    color: 'secondary',
  },
  {
    headline: 'BRING SPECIALIST HEALTHCARE CLOSER TO EVERY COMMUNITY.',
    text: 'Without reliable information, patients struggle to identify trusted, verified doctors and confirm appointment availability. Uncertainty about doctor qualifications and hospital quality leads to delayed treatments and poor health outcomes.',
    icon: ShieldQuestion,
    color: 'accent',
  },
];

const challenges = [
  {
    icon: AlertCircle,
    title: 'Limited Specialist Availability',
    desc: 'Small towns and rural areas often have no specialist doctors, forcing patients to look elsewhere.',
  },
  {
    icon: MapPinOff,
    title: 'Long-Distance Travel',
    desc: 'Patients travel hundreds of kilometers for a single consultation, adding cost and stress.',
  },
  {
    icon: ShieldQuestion,
    title: 'Finding Trusted Doctors',
    desc: 'Difficulty identifying verified, qualified specialists without a reliable platform.',
  },
  {
    icon: Clock,
    title: 'Uncertain Availability',
    desc: 'No easy way to check real-time appointment slots, leading to wasted trips and delays.',
  },
];

function StatementBlock({ statement, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const isEven = index % 2 === 0;

  const colorMap = {
    primary: {
      gradient: 'from-primary to-accent',
      bg: 'bg-primary/5',
      border: 'border-primary/20',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
    },
    secondary: {
      gradient: 'from-secondary to-primary',
      bg: 'bg-secondary/5',
      border: 'border-secondary/20',
      iconBg: 'bg-secondary/10',
      iconColor: 'text-secondary',
    },
    accent: {
      gradient: 'from-accent to-secondary',
      bg: 'bg-accent/5',
      border: 'border-accent/20',
      iconBg: 'bg-accent/10',
      iconColor: 'text-accent',
    },
  };

  const colors = colorMap[statement.color];
  const Icon = statement.icon;

  return (
    <div ref={ref} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-16`}>
      {/* Statement */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -60 : 60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex-1 text-center md:text-left"
      >
        <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${colors.iconBg} mb-6`}>
          <Icon className={`w-7 h-7 ${colors.iconColor}`} />
        </div>
        <h3 className={`text-2xl sm:text-3xl lg:text-4xl font-display font-bold leading-tight bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent`}>
          {statement.headline}
        </h3>
        <p className="mt-4 text-gray-600 text-lg leading-relaxed max-w-lg">
          {statement.text}
        </p>
      </motion.div>

      {/* Decorative element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex-shrink-0"
      >
        <div className={`w-32 h-32 sm:w-40 sm:h-40 rounded-3xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
          <span className={`text-6xl sm:text-7xl font-display font-bold bg-gradient-to-br ${colors.gradient} bg-clip-text text-transparent opacity-30`}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function ChallengeCard({ challenge, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = challenge.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      {/* Timeline connector */}
      {index < challenges.length - 1 && (
        <div className="hidden md:block absolute top-full left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-gray-300 to-transparent" />
      )}

      <div className="card card-hover p-6 text-center">
        <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <h4 className="font-semibold text-gray-900 mb-2">{challenge.title}</h4>
        <p className="text-sm text-gray-500 leading-relaxed">{challenge.desc}</p>
      </div>
    </motion.div>
  );
}

export default function HealthAwareness() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  return (
    <section className="py-20 md:py-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 rounded-full text-sm font-medium mb-4">
            The Healthcare Gap
          </span>
          <h2 className="section-title">
            Why This <span className="gradient-text">Matters</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Millions face challenges accessing specialist healthcare. We&apos;re here to bridge that gap.
          </p>
        </motion.div>

        {/* Statements */}
        <div className="space-y-20 md:space-y-28 mb-24">
          {statements.map((statement, i) => (
            <StatementBlock key={i} statement={statement} index={i} />
          ))}
        </div>

        {/* Challenge cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {challenges.map((challenge, i) => (
            <ChallengeCard key={i} challenge={challenge} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
