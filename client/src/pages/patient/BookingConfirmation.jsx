import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Calendar,
  Clock,
  Building2,
  MapPin,
  User,
  Phone,
  Download,
  Copy,
  Check,
  AlertTriangle,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAppointments, updateAppointmentStatus } from '../../data/demoData';
import { formatDate, formatTime } from '../../utils/helpers';

export default function BookingConfirmation() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  // Find appointment from persistent data
  const appointment = getAppointments().find((a) => a.id === appointmentId) || {
    id: appointmentId,
    patientName: 'Demo Patient',
    patientPhone: '+91 98765 43210',
    doctorName: 'Dr. Ananya Sharma',
    specialty: 'Cardiologist',
    hospitalName: 'City Care Hospital',
    hospitalAddress: '45, MG Road, Dharwad',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    consultationMode: 'in-person',
    fee: 800,
    status: 'confirmed',
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(appointment.id);
    setCopied(true);
    toast.success('Appointment ID copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadReceipt = () => {
    const receiptText = `
============================================================
              MEDICONNECT APPOINTMENT RECEIPT
============================================================
Appointment ID   : ${appointment.id}
Booking Status   : ${appointment.status === 'pending' ? 'PENDING APPROVAL' : appointment.status.toUpperCase()}
Date of Booking  : ${new Date().toLocaleDateString()}

PATIENT DETAILS:
Name             : ${appointment.patientName}
Mobile           : ${appointment.patientPhone || '+91 98765 43210'}

DOCTOR & HOSPITAL:
Doctor           : ${appointment.doctorName}
Specialty        : ${appointment.specialty}
Hospital/Clinic  : ${appointment.hospitalName}
Address          : ${appointment.hospitalAddress}

SCHEDULE:
Appointment Date : ${formatDate(appointment.date)}
Time Slot        : ${formatTime(appointment.time)}
Consultation Mode: ${appointment.consultationMode.toUpperCase()}
Fee Payable      : Rs. ${appointment.fee || 800}

IMPORTANT INSTRUCTIONS:
- Please arrive 15 minutes before your scheduled appointment time.
- Carry this receipt along with previous medical records or prescriptions.
- For rescheduling or cancellation, please visit your dashboard at least 2 hours in advance.
============================================================
          Thank you for choosing MediConnect!
============================================================
    `.trim();

    const element = document.createElement('a');
    const file = new Blob([receiptText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `MediConnect-Receipt-${appointment.id}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('Receipt downloaded successfully!');
  };

  const handleCancelBooking = () => {
    updateAppointmentStatus(appointment.id, 'cancelled');
    toast.success('Appointment cancelled.');
    setShowCancelModal(false);
    navigate('/patient/appointments');
  };

  return (
    <DashboardLayout role="patient">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Success Card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="card p-6 sm:p-10 text-center bg-white border border-gray-100 shadow-xl"
        >
          {/* Animated Green Badge */}
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/10">
            <CheckCircle className="w-12 h-12 stroke-[2.5]" />
          </div>

          <span className={`badge text-xs sm:text-sm font-bold uppercase tracking-wider mb-2 ${
            appointment.status === 'pending' ? 'badge-yellow' : 'badge-green'
          }`}>
            {appointment.status === 'pending' ? 'Pending Doctor Approval' : 'Booking Confirmed'}
          </span>

          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-gray-900 mt-2">
            {appointment.status === 'pending'
              ? 'APPOINTMENT REQUEST SENT!'
              : 'YOUR APPOINTMENT IS CONFIRMED!'}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-md mx-auto">
            {appointment.status === 'pending'
              ? 'Your booking request has been sent to the doctor for approval. You will see confirmation once the doctor accepts.'
              : "Your appointment has been secured on the doctor's calendar. An SMS confirmation will be sent to your registered mobile number."}
          </p>

          {/* Appointment ID Pill */}
          <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl mt-5 border border-gray-200">
            <span className="text-xs text-gray-500">Appointment ID:</span>
            <span className="font-mono font-bold text-gray-900 text-sm">{appointment.id}</span>
            <button
              onClick={handleCopyId}
              className="text-gray-400 hover:text-gray-700 p-1 rounded-md"
              title="Copy ID"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Booking Summary Box */}
          <div className="mt-8 text-left bg-gray-50 rounded-2xl p-6 border border-gray-200/80 space-y-3.5 text-xs sm:text-sm">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-500">Patient:</span>
              <span className="font-bold text-gray-900">{appointment.patientName}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500">Specialist Doctor:</span>
              <span className="font-bold text-gray-900">{appointment.doctorName}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500">Specialty:</span>
              <span className="font-medium text-primary-700">{appointment.specialty}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500">Hospital / Clinic:</span>
              <span className="font-medium text-gray-900 text-right">{appointment.hospitalName}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500">Location:</span>
              <span className="text-gray-600 text-right">{appointment.hospitalAddress}</span>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-gray-200">
              <span className="text-gray-500">Appointment Date:</span>
              <span className="font-bold text-gray-900">{formatDate(appointment.date)}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500">Appointment Time:</span>
              <span className="font-bold text-primary-700">{formatTime(appointment.time)}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500">Consultation Mode:</span>
              <span className="badge badge-blue text-xs uppercase">{appointment.consultationMode}</span>
            </div>
          </div>

          {/* SMS Notification Banner */}
          <div className="mt-5 p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-center gap-2.5 text-left">
            <Phone className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <div>
              <p className="font-semibold">SMS Notification Triggered</p>
              <p className="text-blue-700 text-[11px]">
                Confirmation details delivered to {appointment.patientPhone || '+91 98765 43210'}.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/patient/appointments')}
              className="btn-primary text-xs sm:text-sm py-3 px-6 flex items-center justify-center gap-2"
            >
              View My Appointments
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handleDownloadReceipt}
              className="btn-secondary text-xs sm:text-sm py-3 px-6 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Receipt
            </button>
          </div>

          <div className="mt-4">
            <button
              onClick={() => setShowCancelModal(true)}
              className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
            >
              Need to cancel this appointment?
            </button>
          </div>
        </motion.div>

        {/* Cancellation Modal */}
        {showCancelModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Cancel Appointment?</h3>
              <p className="text-xs text-gray-500">
                Are you sure you want to cancel your appointment with {appointment.doctorName} on {formatDate(appointment.date)}?
              </p>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="btn-secondary flex-1 text-xs py-2"
                >
                  Keep Appointment
                </button>
                <button
                  onClick={handleCancelBooking}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold flex-1 rounded-xl text-xs py-2"
                >
                  Yes, Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

