import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle,
  Star,
  Building2,
  MapPin,
  Phone,
  Calendar,
  Clock,
  Video,
  User,
  MessageSquare,
  ShieldCheck,
  Globe,
  Award,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getDoctorWithHospital, getSpecialties } from '../../data/demoData';
import { getInitials, formatDate, formatTime } from '../../utils/helpers';
import { useCall } from '../../contexts/CallContext';

export default function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { startCall } = useCall();
  const doctor = getDoctorWithHospital(id);

  const [selectedDateIndex, setSelectedDateIndex] = useState(0);

  if (!doctor) {
    return (
      <DashboardLayout role="patient">
        <div className="card p-12 text-center max-w-lg mx-auto space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Doctor Not Found</h2>
          <p className="text-gray-500 text-sm">
            The doctor profile you requested does not exist or may have been unlisted.
          </p>
          <Link to="/patient/search" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Doctor Search
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const specialtyInfo = getSpecialties().find((s) => s.id === doctor.specialty);
  const availableDays = doctor.availability || [];
  const currentDay = availableDays[selectedDateIndex];

  return (
    <DashboardLayout role="patient">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Back Link */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Doctors
        </button>

        {/* Top Header Card */}
        <div className="card p-6 sm:p-8 bg-white border border-gray-100 flex flex-col md:flex-row gap-6 items-start">
          {/* Avatar */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-primary-500 to-primary-700 text-white font-bold text-3xl sm:text-4xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/20">
            {getInitials(doctor.name)}
          </div>

          {/* Core Info */}
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900">
                {doctor.name}
              </h1>
              {doctor.verified && (
                <span className="badge badge-green inline-flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Verified Specialist
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-blue">
                {specialtyInfo?.icon} {specialtyInfo?.name || doctor.specialty}
              </span>
              <span className="text-sm text-gray-500">|</span>
              <span className="text-sm font-medium text-gray-700">{doctor.qualifications}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 pt-1">
              <div className="flex items-center gap-1.5 font-medium">
                <Award className="w-4 h-4 text-primary-600" />
                <span>{doctor.experience} Years Experience</span>
              </div>
              <div className="flex items-center gap-1 font-bold text-gray-900">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span>{doctor.rating}</span>
                <span className="text-xs text-gray-400 font-normal">(120+ reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-gray-400" />
                <span>Languages: {doctor.languages?.join(', ')}</span>
              </div>
            </div>

            <p className="text-sm text-gray-600 pt-2 leading-relaxed max-w-3xl">
              {doctor.bio}
            </p>
          </div>

          {/* Quick Booking CTA Box */}
          <div className="w-full md:w-64 p-5 rounded-2xl bg-gray-50 border border-gray-200/80 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs text-gray-500 font-medium">Consultation Fee</span>
              <div className="text-2xl font-bold text-primary-700">
                ₹{doctor.consultationFee}
                <span className="text-xs font-normal text-gray-500 ml-1">/ visit</span>
              </div>
              <div className="flex gap-2 mt-2">
                {doctor.consultationModes?.includes('in-person') && (
                  <span className="badge text-[11px] bg-white border border-gray-200 text-gray-700 inline-flex items-center gap-1">
                    <User className="w-3 h-3 text-primary-600" /> In-Person
                  </span>
                )}
                {doctor.consultationModes?.includes('online') && (
                  <span className="badge text-[11px] bg-blue-50 border border-blue-200 text-blue-700 inline-flex items-center gap-1">
                    <Video className="w-3 h-3 text-blue-600" /> Online
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Link
                to={`/patient/book/${doctor.id}`}
                className="btn-primary w-full text-center text-sm py-2.5 block"
              >
                Book Appointment
              </Link>
              <Link
                to={`/patient/messages?doctorId=${doctor.id}`}
                className="btn-secondary w-full text-center text-sm py-2.5 inline-flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" />
                Message Doctor
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    startCall({
                      peerId: doctor.id,
                      peerName: doctor.name,
                      peerSubtitle: specialtyInfo?.name || doctor.specialty,
                      mode: 'video',
                    })
                  }
                  className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <Video className="w-4 h-4" />
                  Video Call
                </button>
                <button
                  type="button"
                  onClick={() =>
                    startCall({
                      peerId: doctor.id,
                      peerName: doctor.name,
                      peerSubtitle: specialtyInfo?.name || doctor.specialty,
                      mode: 'audio',
                    })
                  }
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  Call
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hospital Affiliation & Slot Availability */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hospital Information Card */}
          <div className="lg:col-span-1 card p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
              <Building2 className="w-5 h-5 text-primary-600" />
              <h2 className="font-bold text-gray-900 text-lg">Hospital Affiliation</h2>
            </div>

            {doctor.hospital ? (
              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-gray-900 text-base">{doctor.hospital.name}</h3>
                  <span className="badge bg-emerald-50 text-emerald-700 text-xs mt-1">
                    {doctor.hospital.type}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-sm text-gray-600">
                  <MapPin className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                  <div>
                    <p>{doctor.hospital.address}</p>
                    <p className="font-medium text-gray-800">
                      {doctor.hospital.city}, {doctor.hospital.state} - {doctor.hospital.pincode}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-gray-600">
                  <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <a href={`tel:${doctor.hospital.phone}`} className="text-primary-700 hover:underline">
                    {doctor.hospital.phone}
                  </a>
                </div>

                <div className="pt-2">
                  <div className="h-40 rounded-xl bg-gray-100 border border-gray-200 flex flex-col items-center justify-center text-gray-400 text-xs p-4 text-center">
                    <MapPin className="w-8 h-8 text-primary-400 mb-1" />
                    <p className="font-semibold text-gray-600">{doctor.hospital.name}</p>
                    <p>{doctor.hospital.city}, PIN: {doctor.hospital.pincode}</p>
                    <span className="text-[10px] text-gray-400 mt-2">OpenStreetMap Coordinates: {doctor.hospital.lat}, {doctor.hospital.lng}</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">No hospital affiliation details listed.</p>
            )}
          </div>

          {/* Live Appointment Availability Schedule */}
          <div className="lg:col-span-2 card p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary-600" />
                <h2 className="font-bold text-gray-900 text-lg">Verified Working Schedule</h2>
              </div>
              <span className="text-xs text-gray-500">Next 14 Days</span>
            </div>

            {/* Date Selector Chips */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
              {availableDays.map((day, idx) => (
                <button
                  key={day.date}
                  onClick={() => setSelectedDateIndex(idx)}
                  className={`flex-shrink-0 px-4 py-3 rounded-xl border text-center transition-all ${
                    selectedDateIndex === idx
                      ? 'border-primary-600 bg-primary-50 text-primary-900 shadow-sm ring-2 ring-primary-500/20'
                      : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <p className="text-xs uppercase font-medium text-gray-500">{day.dayOfWeek.slice(0, 3)}</p>
                  <p className="text-base font-bold mt-0.5">{day.date.split('-')[2]}</p>
                  <p className="text-[10px] text-primary-700 font-semibold mt-1">
                    {day.slots.filter((s) => s.available).length} slots
                  </p>
                </button>
              ))}
            </div>

            {/* Slots for current date */}
            {currentDay ? (
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-gray-900">
                    Available Slots on {formatDate(currentDay.date)} ({currentDay.dayOfWeek})
                  </h3>
                  <span className="text-xs text-gray-500">Slot duration: 30 mins</span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                  {currentDay.slots.map((slot, sIdx) => (
                    <div
                      key={sIdx}
                      className={`p-2.5 rounded-xl border text-center text-xs font-semibold ${
                        slot.available
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-gray-200 bg-gray-100 text-gray-400 line-through'
                      }`}
                    >
                      {formatTime(slot.time)}
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex justify-end">
                  <Link
                    to={`/patient/book/${doctor.id}?date=${currentDay.date}`}
                    className="btn-primary text-sm inline-flex items-center gap-2"
                  >
                    Select Slot & Book
                  </Link>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">No schedules recorded for this period.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

