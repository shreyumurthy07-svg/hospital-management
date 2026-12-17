import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  Building2,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
  Video,
  User,
  ArrowRight,
  RotateCcw,
  MessageSquare,
  Phone,
} from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAppointments, updateAppointmentStatus } from '../../data/demoData';
import { formatDate, formatTime, getStatusColor } from '../../utils/helpers';
import { useCall } from '../../contexts/CallContext';

export default function MyAppointments() {
  const navigate = useNavigate();
  const { startCall } = useCall();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [appointmentsList, setAppointmentsList] = useState(() => getAppointments());

  const filteredAppointments = appointmentsList.filter((apt) => {
    if (activeTab === 'upcoming') return apt.status === 'confirmed' || apt.status === 'pending';
    if (activeTab === 'completed') return apt.status === 'completed';
    if (activeTab === 'cancelled') return apt.status === 'cancelled';
    return true;
  });

  const handleCancelAppointment = (id) => {
    setAppointmentsList(updateAppointmentStatus(id, 'cancelled'));
    toast.success('Appointment cancelled successfully.');
  };

  return (
    <DashboardLayout role="patient">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900">
              My Appointments
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              View, reschedule, or cancel your specialist doctor consultations.
            </p>
          </div>
          <Link to="/patient/search" className="btn-primary text-xs sm:text-sm py-2.5 px-5 self-start sm:self-auto flex items-center gap-2">
            Book New Appointment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Tabs Bar */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`pb-3 px-4 font-semibold text-sm transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'upcoming'
                ? 'border-primary-600 text-primary-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Clock className="w-4 h-4" />
            Upcoming
            <span className="ml-1 px-2 py-0.5 rounded-full text-xs bg-emerald-100 text-emerald-800 font-bold">
              {appointmentsList.filter((a) => a.status === 'confirmed' || a.status === 'pending').length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('completed')}
            className={`pb-3 px-4 font-semibold text-sm transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'completed'
                ? 'border-primary-600 text-primary-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            Completed
            <span className="ml-1 px-2 py-0.5 rounded-full text-xs bg-blue-100 text-blue-800 font-bold">
              {appointmentsList.filter((a) => a.status === 'completed').length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('cancelled')}
            className={`pb-3 px-4 font-semibold text-sm transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'cancelled'
                ? 'border-primary-600 text-primary-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <XCircle className="w-4 h-4" />
            Cancelled
            <span className="ml-1 px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-600 font-bold">
              {appointmentsList.filter((a) => a.status === 'cancelled').length}
            </span>
          </button>
        </div>

        {/* Appointments List */}
        <div className="space-y-4">
          {filteredAppointments.length === 0 ? (
            <div className="card p-12 text-center space-y-3 bg-white border border-gray-100">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto" />
              <h3 className="font-bold text-gray-900 text-base">No {activeTab} appointments found</h3>
              <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
                {activeTab === 'upcoming'
                  ? "You don't have any scheduled appointments. Find a doctor to get started."
                  : `You have no appointments in the ${activeTab} category.`}
              </p>
              {activeTab === 'upcoming' && (
                <Link to="/patient/search" className="btn-primary text-xs py-2 px-4 inline-block mt-2">
                  Browse Specialists
                </Link>
              )}
            </div>
          ) : (
            filteredAppointments.map((apt) => (
              <motion.div
                key={apt.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-5 sm:p-6 bg-white border border-gray-100 hover:border-gray-200 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                {/* Doctor and Hospital Info */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-full">
                      {apt.specialty}
                    </span>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${getStatusColor(apt.status)}`}>
                      {apt.status === 'pending' ? 'PENDING APPROVAL' : apt.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-400">ID: {apt.id}</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">{apt.doctorName}</h3>

                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{apt.hospitalName}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{apt.hospitalAddress}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 pt-1 text-xs font-medium text-gray-700">
                    <div className="flex items-center gap-1 text-primary-700 font-bold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(apt.date)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-primary-700 font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatTime(apt.time)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {apt.consultationMode === 'online' ? (
                        <span className="text-blue-700 inline-flex items-center gap-1">
                          <Video className="w-3.5 h-3.5" /> Online Consultation
                        </span>
                      ) : (
                        <span className="text-gray-700 inline-flex items-center gap-1">
                          <User className="w-3.5 h-3.5" /> In-Person Visit
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-row flex-wrap md:flex-col gap-2 w-full md:w-auto justify-end pt-3 md:pt-0 border-t md:border-t-0 border-gray-100">
                  {(apt.status === 'confirmed' || apt.status === 'pending') && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          startCall({
                            peerId: apt.doctorId,
                            peerName: apt.doctorName,
                            peerSubtitle: apt.specialty,
                            mode: 'video',
                            roomId: `call-${apt.id}`,
                          })
                        }
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors"
                        title="Start Video Call"
                      >
                        <Video className="w-3.5 h-3.5" /> Video Call
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          startCall({
                            peerId: apt.doctorId,
                            peerName: apt.doctorName,
                            peerSubtitle: apt.specialty,
                            mode: 'audio',
                            roomId: `call-${apt.id}`,
                          })
                        }
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 px-3 rounded-xl inline-flex items-center justify-center gap-1 transition-colors"
                        title="Start Voice Call"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <button
                    onClick={() => navigate(`/patient/booking-confirmation/${apt.id}`)}
                    className="btn-secondary text-xs py-2 px-3 text-center flex-1 md:flex-initial"
                  >
                    View Receipt
                  </button>

                  {(apt.status === 'confirmed' || apt.status === 'pending') && (
                    <button
                      onClick={() => handleCancelAppointment(apt.id)}
                      className="px-3 py-2 text-xs font-semibold rounded-xl text-red-600 hover:bg-red-50 border border-red-200 transition-all flex-1 md:flex-initial"
                    >
                      Cancel
                    </button>
                  )}

                  {apt.status === 'completed' && (
                    <Link
                      to={`/patient/book/${apt.doctorId}`}
                      className="btn-primary text-xs py-2 px-3 text-center flex-1 md:flex-initial inline-flex items-center justify-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" /> Book Again
                    </Link>
                  )}

                  {apt.status === 'cancelled' && (
                    <Link
                      to={`/patient/book/${apt.doctorId}`}
                      className="btn-primary text-xs py-2 px-3 text-center flex-1 md:flex-initial inline-flex items-center justify-center gap-1"
                    >
                      Re-book Slot
                    </Link>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

