import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { User, Stethoscope, Shield, ArrowRight } from 'lucide-react';

const roles = [
  {
    role: 'patient',
    label: 'Patient',
    icon: User,
    description:
      'Find specialists, book appointments, and manage your health journey. Access verified doctors and hospitals near you.',
    color: 'primary',
    gradient: 'from-primary to-emerald-400',
    bg: 'bg-primary/5',
    border: 'border-primary/20',
    hoverBorder: 'hover:border-primary/40',
    btnClass: 'btn-primary',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    role: 'doctor',
    label: 'Doctor',
    icon: Stethoscope,
    description:
      'Manage your practice, appointments, and connect with patients. Showcase your expertise and grow your patient base.',
    color: 'secondary',
    gradient: 'from-secondary to-blue-400',
    bg: 'bg-secondary/5',
    border: 'border-secondary/20',
    hoverBorder: 'hover:border-secondary/40',
    btnClass: 'btn-secondary',
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
  },
  {
    role: 'admin',
    label: 'Admin',
    icon: Shield,
    description:
      'Manage the platform, verify doctors, and monitor operations. Ensure quality and trust across the healthcare network.',
    color: 'accent',
    gradient: 'from-accent to-teal-400',
    bg: 'bg-accent/5',
    border: 'border-accent/20',
    hoverBorder: 'hover:border-accent/40',
    btnClass: 'btn-accent',
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
  },
];

function RoleCard({ roleData, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = roleData.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="flex"
    >
      <div className={`card card-hover flex flex-col w-full p-6 sm:p-8 border ${roleData.border} ${roleData.hoverBorder} transition-all group relative overflow-hidden`}>
        {/* Subtle gradient background on hover */}
        <div className={`absolute inset-0 ${roleData.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

        <div className="relative z-10 flex flex-col flex-1">
          {/* Icon */}
          <div className={`w-16 h-16 rounded-2xl ${roleData.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
            <Icon className={`w-8 h-8 ${roleData.iconColor}`} />
          </div>

          {/* Content */}
          <h3 className="text-xl font-display font-semibold text-gray-900 mb-3">
            {roleData.label}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
            {roleData.description}
          </p>

          {/* Action buttons */}
          <div className="space-y-2.5">
            <Link
              to={`/auth/login?role=${roleData.role}`}
              className={`${roleData.btnClass} w-full justify-center text-center py-3 group/btn`}
            >
              Login as {roleData.label}
              <ArrowRight className="w-4 h-4 ml-2 inline group-hover/btn:translate-x-1 transition-transform" />
            </Link>
            <Link
              to={`/auth/register?role=${roleData.role}`}
              className="block w-full text-center py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors"
            >
              Register as {roleData.label}
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function LoginSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="get-started" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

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
            Join MediConnect
          </span>
          <h2 className="section-title">
            Get Started <span className="gradient-text">Today</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Choose your role to begin. Whether you&apos;re seeking care, providing it, or managing the platform &mdash; we&apos;ve got you covered.
          </p>
        </motion.div>

        {/* Role cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {roles.map((roleData, i) => (
            <RoleCard key={roleData.role} roleData={roleData} index={i} />
          ))}
        </div>

        {/* Additional CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm">
            Don&apos;t have an account?{' '}
            <Link to="/auth/register" className="text-primary font-medium hover:underline">
              Register here
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
