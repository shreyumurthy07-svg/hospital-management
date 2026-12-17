import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Users,
  Clock,
  Star,
  CheckCircle,
  XCircle,
  MessageSquare,
  Settings,
  Activity,
  Video,
  MapPin,
  AlertCircle,
  Phone,
} from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { useCall } from '../../contexts/CallContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { specialtyLabelsKn } from '../../utils/translations';
import {
  getAppointments,
  getHospitals,
  demoConversations,
  getSpecialties,
  resolveDoctorProfile,
  matchesDoctorAppointment,
  upsertAppointmentStatus,
} from '../../data/demoData';
import { formatDate, formatTime, timeAgo, getInitials, getStatusColor, truncate } from '../../utils/helpers';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function DoctorDashboard() {
  const { user } = useAuth();
  const { startCall } = useCall();
  const { language, t } = useLanguage();

  const currentDoctor = resolveDoctorProfile(user);
  const hospital = getHospitals().find(h => h.id === currentDoctor.hospitalId);
  const specialtyInfo = getSpecialties().find(s => s.id === currentDoctor.specialty);

  // Generate appointments for this doctor (real stored bookings for this doctor + demo today's queue)
  const allAppointments = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const storedForDoctor = getAppointments().filter((a) => matchesDoctorAppointment(a, currentDoctor));
    const storedIds = new Set(storedForDoctor.map((a) => a.id));
    const demoQueue = [
      {
        id: 'apt-d-001',
        patientId: 'p1',
        patientName: 'Rahul Mehta',
        doctorId: currentDoctor.id,
        doctorName: currentDoctor.name,
        specialty: specialtyInfo?.name || '',
        hospitalName: hospital?.name || '',
        date: today,
        time: '09:30',
        consultationMode: 'in-person',
        status: 'confirmed',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: 'apt-d-002',
        patientId: 'p2',
        patientName: 'Sita Verma',
        doctorId: currentDoctor.id,
        doctorName: currentDoctor.name,
        specialty: specialtyInfo?.name || '',
        hospitalName: hospital?.name || '',
        date: today,
        time: '10:30',
        consultationMode: 'online',
        status: 'confirmed',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: 'apt-d-003',
        patientId: 'p3',
        patientName: 'Anil Joshi',
        doctorId: currentDoctor.id,
        doctorName: currentDoctor.name,
        specialty: specialtyInfo?.name || '',
        hospitalName: hospital?.name || '',
        date: today,
        time: '14:00',
        consultationMode: 'in-person',
        status: 'pending',
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: 'apt-d-004',
        patientId: 'p4',
        patientName: 'Priya Kulkarni',
        doctorId: currentDoctor.id,
        doctorName: currentDoctor.name,
        specialty: specialtyInfo?.name || '',
        hospitalName: hospital?.name || '',
        date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        time: '11:00',
        consultationMode: 'online',
        status: 'pending',
        createdAt: new Date(Date.now() - 1800000).toISOString(),
      },
    ].filter((d) => !storedIds.has(d.id));
    return [...storedForDoctor, ...demoQueue];
  }, [currentDoctor.id, currentDoctor.name, currentDoctor.email, hospital, specialtyInfo]);

  const [appointments, setAppointments] = useState(allAppointments);

  useEffect(() => {
    setAppointments(allAppointments);
  }, [allAppointments]);

  const today = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter(a => a.date === today && a.status !== 'cancelled');
  const pendingRequests = appointments.filter(a => a.status === 'pending');
  const totalPatients = new Set(appointments.map(a => a.patientId)).size;

  const stats = [
    { label: t('doctor.todayAppts'), value: todaysAppointments.length, icon: Calendar, color: 'bg-primary-100 text-primary-600' },
    { label: t('doctor.totalPatients'), value: totalPatients, icon: Users, color: 'bg-blue-100 text-blue-600' },
    { label: t('doctor.pendingRequests'), value: pendingRequests.length, icon: Clock, color: 'bg-yellow-100 text-yellow-600' },
    { label: t('doctor.rating'), value: currentDoctor.rating, icon: Star, color: 'bg-amber-100 text-amber-600' },
  ];

  const handleAccept = (aptId) => {
    const target = appointments.find((a) => a.id === aptId);
    if (target) upsertAppointmentStatus(target, 'confirmed');
    setAppointments(prev =>
      prev.map(a => (a.id === aptId ? { ...a, status: 'confirmed' } : a))
    );
    toast.success('Appointment confirmed!');
  };

  const handleReject = (aptId) => {
    const target = appointments.find((a) => a.id === aptId);
    if (target) upsertAppointmentStatus(target, 'cancelled');
    setAppointments(prev =>
      prev.map(a => (a.id === aptId ? { ...a, status: 'cancelled' } : a))
    );
    toast.success('Appointment rejected.');
  };

  return (
    <DashboardLayout role="doctor">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {t('doctor.welcome')}, {currentDoctor.name} 👋
            </h1>
            <p className="text-gray-500 mt-1">{t('doctor.overviewSub')}</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className={`badge ${currentDoctor.verified ? 'badge-green' : 'badge-yellow'}`}>
              {currentDoctor.verified ? (
                <><CheckCircle className="w-4 h-4 mr-1" /> Verified</>
              ) : (
                <><AlertCircle className="w-4 h-4 mr-1" /> Pending Verification</>
              )}
            </span>
            <span className="badge badge-blue">
              {language === 'kn' && specialtyLabelsKn[currentDoctor.specialty]
                ? specialtyLabelsKn[currentDoctor.specialty]
                : specialtyInfo?.name || currentDoctor.specialty}
            </span>
            {currentDoctor.licenseNumber && (
              <span className="badge bg-purple-50 text-purple-700 font-mono text-xs">
                License: {currentDoctor.licenseNumber}
              </span>
            )}
            {hospital && (
              <span className="badge bg-gray-100 text-gray-700">
                <MapPin className="w-3 h-3 mr-1" /> {hospital.name}
              </span>
            )}
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.02 }}
              className="dashboard-card flex items-center gap-4"
            >
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Schedule */}
          <motion.div variants={itemVariants} className="lg:col-span-2 dashboard-card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary-600" />
              {t('doctor.todaySchedule')}
            </h2>
            {todaysAppointments.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No appointments scheduled for today</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todaysAppointments.map((apt, index) => (
                  <motion.div
                    key={apt.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold text-sm">
                        {getInitials(apt.patientName)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{apt.patientName}</p>
                        <p className="text-sm text-gray-500">{formatTime(apt.time)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-sm text-gray-500">
                        {apt.consultationMode === 'online' ? (
                          <Video className="w-4 h-4" />
                        ) : (
                          <MapPin className="w-4 h-4" />
                        )}
                        {apt.consultationMode === 'online' ? 'Online' : 'In-Person'}
                      </span>
                      <span className={`badge text-xs ${getStatusColor(apt.status)}`}>
                        {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          startCall({
                            peerId: apt.patientId,
                            peerName: apt.patientName,
                            peerSubtitle: 'Patient Consultation',
                            mode: 'video',
                            roomId: `call-${apt.id}`,
                          })
                        }
                        className="p-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                        title={`Video Call ${apt.patientName}`}
                      >
                        <Video className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          startCall({
                            peerId: apt.patientId,
                            peerName: apt.patientName,
                            peerSubtitle: 'Patient Consultation',
                            mode: 'audio',
                            roomId: `call-${apt.id}`,
                          })
                        }
                        className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                        title={`Voice Call ${apt.patientName}`}
                      >
                        <Phone className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Quick Actions & Recent Messages */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div variants={itemVariants} className="dashboard-card">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('doctor.quickActions')}</h2>
              <div className="space-y-3">
                <a
                  href="/doctor/availability"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary-50 transition-colors group"
                >
                  <Settings className="w-5 h-5 text-primary-600 group-hover:rotate-90 transition-transform" />
                  <span className="text-gray-700 group-hover:text-primary-700">Update Availability</span>
                </a>
                <a
                  href="/doctor/schedule"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary-50 transition-colors group"
                >
                  <Calendar className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700 group-hover:text-primary-700">View Schedule</span>
                </a>
                <a
                  href="/doctor/messages"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary-50 transition-colors group"
                >
                  <MessageSquare className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700 group-hover:text-primary-700">{t('menu.messages')}</span>
                </a>
              </div>
            </motion.div>

            {/* Recent Messages */}
            <motion.div variants={itemVariants} className="dashboard-card">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary-600" />
                Recent Messages
              </h2>
              {demoConversations.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4">No messages yet</p>
              ) : (
                <div className="space-y-3">
                  {demoConversations.map((conv) => (
                    <div
                      key={conv.id}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-full bg-secondary-100 text-secondary-700 flex items-center justify-center font-semibold text-sm">
                        {getInitials(conv.doctorName)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-gray-900">{conv.doctorName}</p>
                        <p className="text-xs text-gray-500 truncate">{truncate(conv.lastMessage, 40)}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <p className="text-xs text-gray-400">{timeAgo(conv.lastMessageTime)}</p>
                        {conv.unread > 0 && (
                          <span className="mt-1 w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Pending Appointment Requests */}
        {pendingRequests.length > 0 && (
          <motion.div variants={itemVariants} className="dashboard-card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-yellow-600" />
              {t('doctor.pendingReqTitle')}
              <span className="badge badge-yellow text-xs">{pendingRequests.length}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingRequests.map((apt, index) => (
                <motion.div
                  key={apt.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 border border-yellow-200 bg-yellow-50/50 rounded-xl"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center font-semibold text-sm">
                      {getInitials(apt.patientName)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{apt.patientName}</p>
                      <p className="text-sm text-gray-500">
                        {formatDate(apt.date)} at {formatTime(apt.time)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    {apt.consultationMode === 'online' ? (
                      <Video className="w-4 h-4" />
                    ) : (
                      <MapPin className="w-4 h-4" />
                    )}
                    {apt.consultationMode === 'online' ? 'Online Consultation' : 'In-Person Visit'}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAccept(apt.id)}
                      className="flex-1 flex items-center justify-center gap-1 bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" /> {t('common.accept')}
                    </button>
                    <button
                      onClick={() => handleReject(apt.id)}
                      className="flex-1 flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                    >
                      <XCircle className="w-4 h-4" /> {t('common.reject')}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </DashboardLayout>
  );
}
