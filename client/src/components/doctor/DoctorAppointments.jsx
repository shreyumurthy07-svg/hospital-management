import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Video,
  MapPin,
  User,
  Filter,
  Phone,
} from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { useCall } from '../../contexts/CallContext';
import {
  getAppointments,
  matchesDoctorAppointment,
  resolveDoctorProfile,
  upsertAppointmentStatus,
} from '../../data/demoData';
import { formatDate, formatTime, getInitials, getStatusColor } from '../../utils/helpers';

const TABS = [
  { id: 'pending', label: 'Pending', icon: Clock },
  { id: 'confirmed', label: 'Confirmed', icon: CheckCircle },
  { id: 'completed', label: 'Completed', icon: Calendar },
  { id: 'cancelled', label: 'Cancelled', icon: XCircle },
];

function generateDemoAppointments(doctorId) {
  const names = [
    'Rahul Mehta', 'Sita Verma', 'Anil Joshi', 'Priya Kulkarni',
    'Deepak Singh', 'Neha Patil', 'Vikash Gupta', 'Anjali Rao',
    'Mohit Sharma', 'Rekha Iyer',
  ];
  const modes = ['in-person', 'online'];
  const appointments = [];
  const now = Date.now();

  // Pending
  for (let i = 0; i < 3; i++) {
    appointments.push({
      id: `apt-p-${i}`,
      patientId: `patient-${i}`,
      patientName: names[i],
      doctorId,
      date: new Date(now + (i + 1) * 86400000).toISOString().split('T')[0],
      time: ['09:00', '10:30', '14:00'][i],
      consultationMode: modes[i % 2],
      status: 'pending',
      createdAt: new Date(now - (i + 1) * 3600000).toISOString(),
    });
  }

  // Confirmed
  for (let i = 0; i < 4; i++) {
    appointments.push({
      id: `apt-c-${i}`,
      patientId: `patient-${i + 3}`,
      patientName: names[i + 3],
      doctorId,
      date: new Date(now + (i + 2) * 86400000).toISOString().split('T')[0],
      time: ['09:30', '11:00', '15:00', '16:30'][i],
      consultationMode: modes[i % 2],
      status: 'confirmed',
      createdAt: new Date(now - (i + 2) * 86400000).toISOString(),
    });
  }

  // Completed
  for (let i = 0; i < 3; i++) {
    appointments.push({
      id: `apt-done-${i}`,
      patientId: `patient-${i}`,
      patientName: names[i + 7],
      doctorId,
      date: new Date(now - (i + 1) * 86400000).toISOString().split('T')[0],
      time: ['09:00', '10:30', '14:00'][i],
      consultationMode: modes[i % 2],
      status: 'completed',
      createdAt: new Date(now - (i + 5) * 86400000).toISOString(),
    });
  }

  // Cancelled
  appointments.push({
    id: 'apt-cancel-0',
    patientId: 'patient-9',
    patientName: names[9],
    doctorId,
    date: new Date(now - 3 * 86400000).toISOString().split('T')[0],
    time: '11:00',
    consultationMode: 'in-person',
    status: 'cancelled',
    createdAt: new Date(now - 7 * 86400000).toISOString(),
  });

  return appointments;
}

const listVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, x: -100, transition: { duration: 0.3 } },
};

export default function DoctorAppointments() {
  const { user } = useAuth();
  const { startCall } = useCall();
  const currentDoctor = resolveDoctorProfile(user);

  const [activeTab, setActiveTab] = useState('pending');
  const [appointments, setAppointments] = useState(() => {
    const storedForDoc = getAppointments().filter((a) => matchesDoctorAppointment(a, currentDoctor));
    const storedIds = new Set(storedForDoc.map((a) => a.id));
    const demoExtras = generateDemoAppointments(currentDoctor.id).filter((a) => !storedIds.has(a.id));
    return [...storedForDoc, ...demoExtras];
  });

  const filteredAppointments = useMemo(
    () => appointments.filter(a => a.status === activeTab),
    [appointments, activeTab]
  );

  const handleStatusChange = (aptId, newStatus, toastMsg) => {
    const target = appointments.find((a) => a.id === aptId);
    if (target) {
      upsertAppointmentStatus(target, newStatus);
    }
    setAppointments(prev =>
      prev.map(a => (a.id === aptId ? { ...a, status: newStatus } : a))
    );
    toast.success(toastMsg);
  };

  const handleAccept = (aptId) => handleStatusChange(aptId, 'confirmed', 'Appointment confirmed!');
  const handleReject = (aptId) => handleStatusChange(aptId, 'cancelled', 'Appointment rejected.');
  const handleCancel = (aptId) => handleStatusChange(aptId, 'cancelled', 'Appointment cancelled.');
  const handleComplete = (aptId) => handleStatusChange(aptId, 'completed', 'Appointment marked as completed.');

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Calendar className="w-7 h-7 text-primary-600" />
            Appointments
          </h1>
          <p className="text-gray-500 mt-1">Manage your appointment requests and schedule</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {TABS.map(tab => {
            const count = appointments.filter(a => a.status === tab.id).length;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Appointment List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="space-y-4"
          >
            {filteredAppointments.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Calendar className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No {activeTab} appointments</p>
                <p className="text-gray-300 text-sm mt-1">
                  {activeTab === 'pending'
                    ? 'New appointment requests will appear here'
                    : `Your ${activeTab} appointments will be shown here`}
                </p>
              </motion.div>
            ) : (
              filteredAppointments.map(apt => (
                <motion.div
                  key={apt.id}
                  variants={cardVariants}
                  layout
                  className="dashboard-card"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold text-lg">
                        {getInitials(apt.patientName)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{apt.patientName}</h3>
                        <div className="flex items-center gap-3 text-sm text-gray-500 mt-1 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(apt.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {formatTime(apt.time)}
                          </span>
                          <span className="flex items-center gap-1">
                            {apt.consultationMode === 'online' ? (
                              <Video className="w-3.5 h-3.5" />
                            ) : (
                              <MapPin className="w-3.5 h-3.5" />
                            )}
                            {apt.consultationMode === 'online' ? 'Online' : 'In-Person'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:justify-end">
                      <span className={`badge text-xs ${getStatusColor(apt.status)}`}>
                        {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                      </span>

                      {apt.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAccept(apt.id)}
                            className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white py-1.5 px-3 rounded-lg text-sm font-medium transition-colors"
                          >
                            <CheckCircle className="w-4 h-4" /> Accept
                          </button>
                          <button
                            onClick={() => handleReject(apt.id)}
                            className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white py-1.5 px-3 rounded-lg text-sm font-medium transition-colors"
                          >
                            <XCircle className="w-4 h-4" /> Reject
                          </button>
                        </div>
                      )}

                      {apt.status === 'confirmed' && (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              startCall({
                                peerId: apt.patientId,
                                peerName: apt.patientName,
                                peerSubtitle: 'Patient Teleconsultation',
                                mode: 'video',
                                roomId: `call-${apt.id}`,
                              })
                            }
                            className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white py-1.5 px-3 rounded-lg text-sm font-medium transition-colors"
                            title="Video Call Patient"
                          >
                            <Video className="w-4 h-4" /> Video Call
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              startCall({
                                peerId: apt.patientId,
                                peerName: apt.patientName,
                                peerSubtitle: 'Patient Teleconsultation',
                                mode: 'audio',
                                roomId: `call-${apt.id}`,
                              })
                            }
                            className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-2.5 rounded-lg text-sm font-medium transition-colors"
                            title="Voice Call Patient"
                          >
                            <Phone className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleComplete(apt.id)}
                            className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-3 rounded-lg text-sm font-medium transition-colors"
                          >
                            <CheckCircle className="w-4 h-4" /> Complete
                          </button>
                          <button
                            onClick={() => handleCancel(apt.id)}
                            className="flex items-center gap-1 bg-gray-500 hover:bg-gray-600 text-white py-1.5 px-3 rounded-lg text-sm font-medium transition-colors"
                          >
                            <XCircle className="w-4 h-4" /> Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
