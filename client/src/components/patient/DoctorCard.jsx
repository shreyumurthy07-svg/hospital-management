import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Building2,
  CheckCircle,
  Star,
  Clock,
  Video,
  User,
  Briefcase,
  Phone,
} from 'lucide-react';
import { getInitials } from '../../utils/helpers';
import { useCall } from '../../contexts/CallContext';

export default function DoctorCard({ doctor, distance }) {
  const { startCall } = useCall();
  if (!doctor) return null;

  const specialtyLabel =
    doctor.specialty?.charAt(0).toUpperCase() + doctor.specialty?.slice(1) || '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card card-hover flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
          {getInitials(doctor.name)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-gray-900 text-lg leading-tight truncate">
              {doctor.name}
            </h3>
            {doctor.verified && (
              <span className="badge badge-green inline-flex items-center gap-1 flex-shrink-0">
                <CheckCircle className="w-3 h-3" />
                Verified
              </span>
            )}
          </div>

          <span className="badge badge-blue mt-1 inline-block">
            {specialtyLabel}
          </span>

          <p className="text-sm text-gray-500 mt-1 truncate">
            {doctor.qualifications}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-2 flex-1">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Briefcase className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span>{doctor.experience} years experience</span>
        </div>

        {doctor.hospital && (
          <>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Building2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span className="truncate">{doctor.hospital.name}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span>{doctor.hospital.city}</span>
              {distance != null && (
                <span className="text-primary-600 font-medium">
                  ({distance} km away)
                </span>
              )}
            </div>
          </>
        )}

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Star className="w-4 h-4 text-yellow-400 flex-shrink-0" />
          <span className="font-medium">{doctor.rating}</span>
        </div>

        {/* Fee */}
        <div className="text-lg font-bold text-primary-700 mt-1">
          ₹{doctor.consultationFee}
          <span className="text-xs font-normal text-gray-500 ml-1">
            per visit
          </span>
        </div>

        {/* Consultation modes */}
        <div className="flex gap-2 flex-wrap mt-1">
          {doctor.consultationModes?.includes('in-person') && (
            <span className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
              <User className="w-3 h-3" />
              In-Person
            </span>
          )}
          {doctor.consultationModes?.includes('online') && (
            <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
              <Video className="w-3 h-3" />
              Online
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
        <button
          type="button"
          onClick={() =>
            startCall({
              peerId: doctor.id,
              peerName: doctor.name,
              peerSubtitle: specialtyLabel,
              mode: 'audio',
            })
          }
          className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
          title={`Voice Call ${doctor.name}`}
          aria-label={`Voice Call ${doctor.name}`}
        >
          <Phone className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() =>
            startCall({
              peerId: doctor.id,
              peerName: doctor.name,
              peerSubtitle: specialtyLabel,
              mode: 'video',
            })
          }
          className="p-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors"
          title={`Video Call ${doctor.name}`}
          aria-label={`Video Call ${doctor.name}`}
        >
          <Video className="w-4 h-4" />
        </button>
        <Link
          to={`/patient/doctor/${doctor.id}`}
          className="btn-secondary flex-1 text-center text-xs sm:text-sm py-2"
        >
          Profile
        </Link>
        <Link
          to={`/patient/book/${doctor.id}`}
          className="btn-primary flex-1 text-center text-xs sm:text-sm py-2"
        >
          Book
        </Link>
      </div>
    </motion.div>
  );
}
