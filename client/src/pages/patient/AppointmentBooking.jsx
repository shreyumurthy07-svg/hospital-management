import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  User,
  Video,
  Building2,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  FileText,
  Phone,
  CreditCard,
} from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getDoctorWithHospital, addAppointment } from '../../data/demoData';
import { useAuth } from '../../contexts/AuthContext';
import { formatDate, formatTime, generateAppointmentId } from '../../utils/helpers';
import api from '../../services/api';

const STEPS = [
  { id: 1, title: 'Mode' },
  { id: 2, title: 'Date' },
  { id: 3, title: 'Time Slot' },
  { id: 4, title: 'Confirm' },
];

export default function AppointmentBooking() {
  const { doctorId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const doctor = getDoctorWithHospital(doctorId);

  const [currentStep, setCurrentStep] = useState(1);
  const [consultationMode, setConsultationMode] = useState(
    doctor?.consultationModes?.includes('in-person') ? 'in-person' : 'online'
  );
  const [selectedDate, setSelectedDate] = useState(
    searchParams.get('date') || doctor?.availability?.[0]?.date || ''
  );
  const [selectedTime, setSelectedTime] = useState('');
  const [patientNotes, setPatientNotes] = useState('');
  const [patientPhone, setPatientPhone] = useState(user?.phone || '+91 98765 43210');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!doctor) {
    return (
      <DashboardLayout role="patient">
        <div className="card p-12 text-center max-w-lg mx-auto">
          <p className="text-gray-600">Doctor not found.</p>
        </div>
      </DashboardLayout>
    );
  }

  // Get slots for the selected date
  const daySchedule = doctor.availability?.find((d) => d.date === selectedDate);
  const availableSlots = daySchedule?.slots || [];

  const morningSlots = availableSlots.filter((s) => {
    const hour = parseInt(s.time.split(':')[0], 10);
    return hour < 12;
  });
  const afternoonSlots = availableSlots.filter((s) => {
    const hour = parseInt(s.time.split(':')[0], 10);
    return hour >= 12 && hour < 17;
  });
  const eveningSlots = availableSlots.filter((s) => {
    const hour = parseInt(s.time.split(':')[0], 10);
    return hour >= 17;
  });

  const handleNextStep = () => {
    if (currentStep === 2 && !selectedDate) {
      toast.error('Please choose an appointment date');
      return;
    }
    if (currentStep === 3 && !selectedTime) {
      toast.error('Please select an available time slot');
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);
    const appointmentId = generateAppointmentId();

    const newAppointment = {
      id: appointmentId,
      patientId: user?.id || user?.uid || 'patient-demo',
      patientName: user?.name || 'Demo Patient',
      patientEmail: user?.email || '',
      patientPhone: patientPhone,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorEmail: doctor.email || '',
      specialty: doctor.specialty,
      hospitalName: doctor.hospital?.name || 'Local Healthcare Centre',
      hospitalAddress: doctor.hospital?.address || 'City Centre',
      date: selectedDate,
      time: selectedTime,
      consultationMode,
      notes: patientNotes,
      status: 'pending',
      fee: doctor.consultationFee,
      createdAt: new Date().toISOString(),
    };

    try {
      // Try backend API call if available
      await api.bookAppointment(newAppointment).catch(() => null);
    } catch (err) {
      console.warn('API error (falling back to demo mode)', err);
    }

    // Always append to persistent local data store for immediate responsive UI
    addAppointment(newAppointment);

    toast.success('Appointment booked successfully!');
    setIsSubmitting(false);
    navigate(`/patient/booking-confirmation/${appointmentId}`);
  };

  return (
    <DashboardLayout role="patient">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900">
              Book Appointment
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Select consultation options with <strong className="text-gray-800">{doctor.name}</strong>
            </p>
          </div>
          <button
            onClick={() => navigate(`/patient/doctor/${doctor.id}`)}
            className="text-xs sm:text-sm text-gray-500 hover:text-gray-800 flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Cancel
          </button>
        </div>

        {/* Stepper Progress Bar */}
        <div className="card p-4 sm:p-6 bg-white border border-gray-100">
          <div className="flex items-center justify-between">
            {STEPS.map((s, idx) => (
              <React.Fragment key={s.id}>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      currentStep > s.id
                        ? 'bg-primary-600 text-white'
                        : currentStep === s.id
                        ? 'bg-primary-100 text-primary-800 ring-4 ring-primary-50'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {currentStep > s.id ? <CheckCircle className="w-4 h-4" /> : s.id}
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-semibold hidden md:inline ${
                      currentStep === s.id ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {s.title}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 sm:mx-4 transition-all ${
                      currentStep > s.id ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step Contents */}
        <div className="card p-6 sm:p-8 bg-white border border-gray-100 min-h-[380px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {/* Step 1: Mode Selection */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Choose Consultation Type</h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Select whether you want to visit the hospital or consult online.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {doctor.consultationModes?.includes('in-person') && (
                    <div
                      onClick={() => setConsultationMode('in-person')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                        consultationMode === 'in-person'
                          ? 'border-primary-600 bg-primary-50/50 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-3">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-gray-900">In-Person Consultation</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Visit Dr. {doctor.name} at {doctor.hospital?.name || 'the clinic'} in {doctor.hospital?.city}.
                      </p>
                      <div className="mt-4 pt-3 border-t border-gray-100 text-xs font-semibold text-primary-800">
                        Fee: ₹{doctor.consultationFee}
                      </div>
                    </div>
                  )}

                  {doctor.consultationModes?.includes('online') && (
                    <div
                      onClick={() => setConsultationMode('online')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                        consultationMode === 'online'
                          ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                        <Video className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-gray-900">Online Video Consultation</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Convenient remote appointment from the comfort of your home.
                      </p>
                      <div className="mt-4 pt-3 border-t border-gray-100 text-xs font-semibold text-blue-800">
                        Fee: ₹{doctor.consultationFee}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 2: Date Selection */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Select an Appointment Date</h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Select from verified doctor availability slots for the next 2 weeks.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
                  {doctor.availability?.map((day) => {
                    const isSelected = selectedDate === day.date;
                    const freeCount = day.slots.filter((s) => s.available).length;
                    return (
                      <div
                        key={day.date}
                        onClick={() => setSelectedDate(day.date)}
                        className={`p-3 rounded-2xl border-2 cursor-pointer text-center transition-all ${
                          isSelected
                            ? 'border-primary-600 bg-primary-50 shadow-sm ring-2 ring-primary-500/20'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <p className="text-[11px] uppercase font-bold text-gray-400">
                          {day.dayOfWeek.slice(0, 3)}
                        </p>
                        <p className="text-lg font-extrabold text-gray-900 my-1">
                          {day.date.split('-')[2]}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {new Date(day.date).toLocaleString('default', { month: 'short' })}
                        </p>
                        <span
                          className={`inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                            freeCount > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          {freeCount} slots
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 3: Time Slot Selection */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Select Time Slot on {formatDate(selectedDate)}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Each consultation is allotted a 30-minute guaranteed window.
                  </p>
                </div>

                {/* Morning Slots */}
                {morningSlots.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Morning
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                      {morningSlots.map((slot, idx) => (
                        <button
                          key={idx}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`p-2.5 rounded-xl text-xs font-semibold border transition-all ${
                            selectedTime === slot.time
                              ? 'bg-primary-600 text-white border-primary-600 shadow-md ring-2 ring-primary-300'
                              : slot.available
                              ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed line-through'
                          }`}
                        >
                          {formatTime(slot.time)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Afternoon Slots */}
                {afternoonSlots.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Afternoon
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                      {afternoonSlots.map((slot, idx) => (
                        <button
                          key={idx}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`p-2.5 rounded-xl text-xs font-semibold border transition-all ${
                            selectedTime === slot.time
                              ? 'bg-primary-600 text-white border-primary-600 shadow-md ring-2 ring-primary-300'
                              : slot.available
                              ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed line-through'
                          }`}
                        >
                          {formatTime(slot.time)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Evening Slots */}
                {eveningSlots.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Evening
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                      {eveningSlots.map((slot, idx) => (
                        <button
                          key={idx}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`p-2.5 rounded-xl text-xs font-semibold border transition-all ${
                            selectedTime === slot.time
                              ? 'bg-primary-600 text-white border-primary-600 shadow-md ring-2 ring-primary-300'
                              : slot.available
                              ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed line-through'
                          }`}
                        >
                          {formatTime(slot.time)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 4: Review and Confirm */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Review & Confirm Appointment</h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Please double-check your booking details before confirming.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Summary Card */}
                  <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                    <h3 className="font-bold text-gray-900 text-sm border-b pb-2">
                      Appointment Summary
                    </h3>
                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Doctor:</span>
                        <span className="font-semibold text-gray-900">{doctor.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Specialty:</span>
                        <span className="font-semibold text-gray-900 capitalize">{doctor.specialty}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Hospital:</span>
                        <span className="font-semibold text-gray-900">{doctor.hospital?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Date:</span>
                        <span className="font-semibold text-primary-700">{formatDate(selectedDate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Time Slot:</span>
                        <span className="font-semibold text-primary-700">{formatTime(selectedTime)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Mode:</span>
                        <span className="font-semibold text-gray-900 capitalize">{consultationMode}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t font-bold text-base text-gray-900">
                        <span>Total Payable at Clinic:</span>
                        <span className="text-primary-700">₹{doctor.consultationFee}</span>
                      </div>
                    </div>
                  </div>

                  {/* Patient Info Inputs */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Patient Name
                      </label>
                      <input
                        type="text"
                        disabled
                        value={user?.name || 'Demo Patient'}
                        className="input-field text-sm bg-gray-100 cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Mobile Number for SMS Confirmation
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={patientPhone}
                          onChange={(e) => setPatientPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="input-field pl-10 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Symptoms or Reason for Consultation (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={patientNotes}
                        onChange={(e) => setPatientNotes(e.target.value)}
                        placeholder="Briefly describe your health condition or symptoms..."
                        className="input-field text-sm resize-none"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stepper Navigation Buttons */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="btn-secondary text-xs sm:text-sm py-2 px-4 inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="btn-primary text-xs sm:text-sm py-2 px-6 inline-flex items-center gap-1.5"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmBooking}
                className="btn-primary text-xs sm:text-sm py-2.5 px-8 inline-flex items-center gap-2 shadow-lg"
              >
                {isSubmitting ? (
                  <span>Reserving Slot...</span>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Confirm & Book Now
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

