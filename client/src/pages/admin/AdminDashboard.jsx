import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  Stethoscope,
  CalendarCheck,
  Building2,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Shield,
  Activity,
} from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useLanguage } from '../../contexts/LanguageContext';
import { specialtyLabelsKn } from '../../utils/translations';
import {
  getDoctors,
  getHospitals,
  getPatients,
  getAppointments,
  updateDoctorVerification,
  removeDoctor,
} from '../../data/demoData';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const [doctors, setDoctors] = useState(() => getDoctors());
  const hospitals = getHospitals();
  const patients = getPatients();
  const appointments = getAppointments();

  // Pending doctors to verify
  const pendingDoctors = doctors.filter((d) => !d.verified);

  const stats = [
    {
      label: t('admin.regPatients'),
      value: patients.length.toString(),
      icon: Users,
      color: 'bg-blue-100 text-blue-700',
      trend: 'Active community members',
    },
    {
      label: t('admin.regDoctors'),
      value: doctors.length.toString(),
      icon: Stethoscope,
      color: 'bg-emerald-100 text-emerald-700',
      trend: `${pendingDoctors.length} pending review`,
    },
    {
      label: t('admin.partnerHospitals'),
      value: hospitals.length.toString(),
      icon: Building2,
      color: 'bg-purple-100 text-purple-700',
      trend: `Across ${new Set(hospitals.map((h) => h.city)).size} cities`,
    },
    {
      label: t('admin.totalConsults'),
      value: appointments.length.toString(),
      icon: CalendarCheck,
      color: 'bg-teal-100 text-teal-700',
      trend: 'Live booking logs',
    },
  ];

  const handleVerifyDoctor = (doctorId) => {
    const doc = doctors.find((d) => d.id === doctorId);
    if (doc && !doc.licenseNumber?.trim()) {
      toast.error(`Cannot verify ${doc.name}: Medical License Number is missing.`);
      return;
    }
    const updated = updateDoctorVerification(doctorId, true);
    setDoctors(updated);
    if (doc) {
      toast.success(`${doc.name} (License: ${doc.licenseNumber}) credentials verified!`);
    }
  };

  const handleRejectDoctor = (doctorId) => {
    const doc = doctors.find((d) => d.id === doctorId);
    const updated = removeDoctor(doctorId);
    setDoctors(updated);
    if (doc) {
      toast.error(`Registration for ${doc.name} rejected and removed.`);
    }
  };

  return (
    <DashboardLayout role="admin">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary-600" />
              {t('admin.title')}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {t('admin.subtitle')}
            </p>
          </div>
          <span className="badge badge-yellow text-xs self-start sm:self-auto py-1 px-3">
            {t('admin.statusHealthy')}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="card p-5 bg-white border border-gray-100 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{s.label}</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">{s.value}</p>
                <p className="text-[11px] text-primary-700 font-semibold mt-1">{s.trend}</p>
              </div>
              <div className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center`}>
                <s.icon className="w-6 h-6" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pending Doctor Verifications */}
        <div className="card p-6 bg-white border border-gray-100 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-gray-900">
                {t('admin.pendingVerify')} ({pendingDoctors.length})
              </h2>
            </div>
            <Link
              to="/admin/doctors"
              className="text-xs font-semibold text-primary-700 hover:text-primary-800 flex items-center gap-1"
            >
              {t('admin.manageAllDoctors')} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {pendingDoctors.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-xs">
              <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              All registered doctors are currently verified.
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {pendingDoctors.map((doc) => (
                <div
                  key={doc.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base">{doc.name}</h4>
                      <span className="badge badge-yellow text-[10px]">Awaiting Verification</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {doc.qualifications} • {language === 'kn' && specialtyLabelsKn[doc.specialty] ? specialtyLabelsKn[doc.specialty] : doc.specialty.toUpperCase()} • {doc.experience} yrs exp
                    </p>
                    <p className="text-xs mt-1">
                      <span className="font-semibold text-gray-600">License No: </span>
                      {doc.licenseNumber ? (
                        <span className="font-mono bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded font-semibold">
                          {doc.licenseNumber}
                        </span>
                      ) : (
                        <span className="text-red-500 font-semibold">Missing (Required to Verify)</span>
                      )}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleVerifyDoctor(doc.id)}
                      className="btn-primary text-xs py-2 px-4 flex items-center gap-1"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      {t('admin.approveVerify')}
                    </button>
                    <button
                      onClick={() => handleRejectDoctor(doc.id)}
                      className="px-3 py-2 text-xs font-semibold rounded-xl text-red-600 hover:bg-red-50 border border-red-200 transition-all"
                    >
                      {t('common.reject')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Management Shortcuts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/admin/hospitals"
            className="card p-5 hover:border-primary-400 border border-gray-100 transition-all flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Hospital Facilities</h4>
              <p className="text-xs text-gray-400 mt-0.5">Manage partner clinics</p>
            </div>
          </Link>

          <Link
            to="/admin/specialties"
            className="card p-5 hover:border-primary-400 border border-gray-100 transition-all flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Specialty Categories</h4>
              <p className="text-xs text-gray-400 mt-0.5">Manage medical classifications</p>
            </div>
          </Link>

          <Link
            to="/admin/appointments"
            className="card p-5 hover:border-primary-400 border border-gray-100 transition-all flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
              <CalendarCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">All Consultations</h4>
              <p className="text-xs text-gray-400 mt-0.5">Real-time booking logs</p>
            </div>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}

