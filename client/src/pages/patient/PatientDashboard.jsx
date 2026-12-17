import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  Calendar,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Stethoscope,
  Building2,
  Clock,
  ShieldCheck,
  Phone,
  Star,
  CheckCircle2,
  Navigation,
  Video,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import LocationSelector from '../../components/common/LocationSelector';
import DoctorCard from '../../components/patient/DoctorCard';
import { useAuth } from '../../contexts/AuthContext';
import { useCall } from '../../contexts/CallContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { specialtyLabelsKn } from '../../utils/translations';
import { useGeolocation } from '../../hooks/useGeolocation';
import {
  getSpecialties,
  getApprovedDoctors,
  getHospitals,
  getAppointments,
  calculateDistance,
  normalizeCityName,
  resolveCityCoords,
  resolveKarnatakaDistrict,
} from '../../data/demoData';
import { formatDate, formatTime } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function PatientDashboard() {
  const { user } = useAuth();
  const { startCall } = useCall();
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const {
    location,
    city,
    isLive,
    loading: geoLoading,
    error: geoError,
    requestLocation,
    setManualLocation,
  } = useGeolocation();
  const [searchQuery, setSearchQuery] = useState('');

  const specialties = getSpecialties();
  const allDoctors = getApprovedDoctors();
  const allHospitals = getHospitals();
  const allAppointments = getAppointments();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/patient/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else if (city) {
      navigate(`/patient/search?city=${encodeURIComponent(city)}`);
    } else {
      navigate('/patient/search');
    }
  };

  const handleSpecialtyClick = (specialtyId) => {
    navigate(`/patient/search?specialty=${specialtyId}`);
  };

  const handleLiveLocationClick = async () => {
    const res = await requestLocation();
    if (res?.city) {
      toast.success(`Live location set to ${res.city} District`);
    }
  };

  // Current selected city/district name (empty string means "All Locations")
  const selectedCity = city ? normalizeCityName(city) : '';
  const selectedDistrict = selectedCity ? resolveKarnatakaDistrict(selectedCity) : null;
  const activeCoords = location || (selectedCity ? resolveCityCoords(selectedCity) : null);

  // Hospitals & their affiliated doctors for the selected location
  const { locationHospitals, isNearestFallback } = useMemo(() => {
    const attachDoctors = (list) =>
      list.map((h) => ({
        ...h,
        distance:
          activeCoords && h.lat != null && h.lng != null
            ? calculateDistance(activeCoords.lat, activeCoords.lng, h.lat, h.lng)
            : null,
        doctors: allDoctors.filter((d) => d.hospitalId === h.id),
      }));

    if (!selectedCity) {
      return {
        locationHospitals: attachDoctors(allHospitals),
        isNearestFallback: false,
      };
    }

    const norm = selectedCity.toLowerCase();
    const distNorm = (selectedDistrict || '').toLowerCase();

    // Exact city match first (e.g. "Hubli" -> Hubli hospitals, "Shivamogga" -> Shivamogga hospitals)
    const cityMatched = allHospitals.filter((h) => {
      const hCityNorm = normalizeCityName(h.city).toLowerCase();
      return hCityNorm === norm || h.city.toLowerCase() === norm;
    });

    // Otherwise match by district (e.g. "Belagavi" -> Belgaum hospital, "Dakshina Kannada" -> Mangalore hospital)
    const matched =
      cityMatched.length > 0
        ? cityMatched
        : allHospitals.filter((h) => {
            const hDist = (h.district || '').toLowerCase();
            return hDist === norm || (distNorm && hDist === distNorm);
          });

    if (matched.length > 0) {
      return {
        locationHospitals: attachDoctors(matched),
        isNearestFallback: false,
      };
    }

    // No hospital directly in this district -> find nearest regional hospitals via Haversine distance
    const sortedNearest = attachDoctors(allHospitals).sort(
      (a, b) => (a.distance ?? 99999) - (b.distance ?? 99999)
    );
    return {
      locationHospitals: sortedNearest.slice(0, 3),
      isNearestFallback: true,
    };
  }, [selectedCity, selectedDistrict, activeCoords, allHospitals, allDoctors]);

  // Recommended specialists prioritized near selected city
  const recommendedDoctors = useMemo(() => {
    const merged = allDoctors.map((doc) => {
      const hospital = allHospitals.find((h) => h.id === doc.hospitalId);
      const distance =
        activeCoords && hospital?.lat != null && hospital?.lng != null
          ? calculateDistance(activeCoords.lat, activeCoords.lng, hospital.lat, hospital.lng)
          : null;
      return { ...doc, hospital, distance };
    });

    if (activeCoords) {
      merged.sort((a, b) => (a.distance ?? 99999) - (b.distance ?? 99999));
    }
    return merged.slice(0, 4);
  }, [allDoctors, allHospitals, activeCoords]);

  // Patient's upcoming appointments (both pending approval & confirmed)
  const upcomingAppointments = allAppointments.filter(
    (a) => a.status === 'confirmed' || a.status === 'pending'
  );

  return (
    <DashboardLayout role="patient">
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl bg-gradient-to-r from-primary-700 via-primary-600 to-teal-700 text-white p-6 sm:p-8 md:p-10 shadow-xl"
        >
          {/* Decorative background clipped separately so dropdown is never clipped */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
            <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute right-10 -bottom-10 w-64 h-64 rounded-full bg-accent-400/20 blur-xl" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs sm:text-sm font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5 text-accent-300" />
              {t('patient.heroBadge')}
            </span>
            <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight">
              {t('patient.hello')}, {user?.name || t('auth.patient')}! 👋
            </h1>
            <p className="mt-2 text-primary-100 text-sm sm:text-base leading-relaxed">
              {t('patient.heroSub')}
            </p>

            {/* Location Selector Bar */}
            <div className="mt-6 relative z-30 bg-white/10 backdrop-blur-md rounded-2xl p-2.5 sm:p-3 border border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <LocationSelector
                  currentCity={selectedCity}
                  onLocationChange={(newCity) => setManualLocation(newCity)}
                  onRequestGeolocation={handleLiveLocationClick}
                  isLoading={geoLoading}
                  isLive={isLive}
                />
                <button
                  type="button"
                  onClick={handleLiveLocationClick}
                  disabled={geoLoading}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold shadow-sm transition-all disabled:opacity-60"
                  title="Auto-detect your district using live GPS location"
                >
                  <Navigation className={`w-3.5 h-3.5 ${geoLoading ? 'animate-spin' : ''}`} />
                  {geoLoading ? t('patient.locating') : t('patient.liveLocation')}
                </button>
              </div>
              {selectedCity && (
                <span className="text-xs text-primary-100 flex items-center gap-1.5 px-1">
                  {isLive ? `Live District: ${selectedCity}` : `Selected: ${selectedCity}`}
                </span>
              )}
            </div>

            {geoError && (
              <p className="mt-2 text-xs text-amber-200 bg-black/20 rounded-lg px-3 py-1.5 inline-block">
                {geoError}
              </p>
            )}

            {/* Quick Search Bar */}
            <form onSubmit={handleSearchSubmit} className="mt-4 relative z-10 flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('patient.searchPlaceholder')}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-400 text-sm shadow-md"
                />
              </div>
              <button
                type="submit"
                className="bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm whitespace-nowrap"
              >
                {t('patient.findSpecialistBtn')}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>

        {/* Quick Actions Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => navigate('/patient/search')}
            className="card p-5 cursor-pointer hover:border-primary-400 border border-gray-100 flex items-center gap-4 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">{t('patient.qaFind')}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{t('patient.qaFindSub')}</p>
            </div>
          </div>

          <div
            onClick={() => navigate('/patient/appointments')}
            className="card p-5 cursor-pointer hover:border-blue-400 border border-gray-100 flex items-center gap-4 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">{t('patient.qaAppts')}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{t('patient.qaApptsSub')}</p>
            </div>
          </div>

          <div
            onClick={() => navigate('/patient/messages')}
            className="card p-5 cursor-pointer hover:border-teal-400 border border-gray-100 flex items-center gap-4 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">{t('patient.qaChat')}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{t('patient.qaChatSub')}</p>
            </div>
          </div>

          <div
            onClick={() => {
              const firstDoc = allDoctors[0];
              if (firstDoc) {
                startCall({
                  peerId: firstDoc.id,
                  peerName: firstDoc.name,
                  peerSubtitle: firstDoc.specialty,
                  mode: 'video',
                });
              } else {
                navigate('/patient/messages');
              }
            }}
            className="card p-5 cursor-pointer hover:border-emerald-400 border border-gray-100 flex items-center gap-4 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">{t('patient.qaTele')}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{t('patient.qaTeleSub')}</p>
            </div>
          </div>
        </div>

        {/* Upcoming Appointments section */}
        {upcomingAppointments.length > 0 && (
          <div className="card p-6 bg-gradient-to-r from-emerald-50/50 to-teal-50/50 border border-emerald-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-bold text-gray-900">{t('patient.upcomingAppts')}</h2>
              </div>
              <button
                onClick={() => navigate('/patient/appointments')}
                className="text-xs sm:text-sm font-semibold text-primary-700 hover:text-primary-800 flex items-center gap-1"
              >
                {t('common.viewAll')} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-semibold text-primary-600 uppercase tracking-wide">
                        {apt.specialty}
                      </p>
                      <h4 className="font-bold text-gray-900 text-base">{apt.doctorName}</h4>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                        <Building2 className="w-3.5 h-3.5" />
                        <span>{apt.hospitalName}</span>
                      </div>
                    </div>
                    <span className={`badge text-xs ${apt.status === 'pending' ? 'badge-yellow' : 'badge-green'}`}>
                      {apt.status === 'pending' ? 'Pending Approval' : 'Confirmed'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 text-xs text-gray-600 gap-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      {formatDate(apt.date)} at {formatTime(apt.time)}
                    </span>
                    <div className="flex items-center gap-2">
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
                        className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                        title={`Voice Call ${apt.doctorName}`}
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </button>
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
                        className="p-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                        title={`Video Call ${apt.doctorName}`}
                      >
                        <Video className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => navigate(`/patient/booking-confirmation/${apt.id}`)}
                        className="text-primary-600 hover:text-primary-700 font-semibold"
                      >
                        {t('common.viewReceipt')} →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Selected Location Hospitals & Their Doctors */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span>🏥</span>
                {!selectedCity
                  ? t('patient.allHospitals')
                  : isNearestFallback
                  ? `${t('patient.nearestHospitalsTo')} ${selectedCity}`
                  : `${t('patient.hospitalsIn')} ${selectedCity}`}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                {!selectedCity
                  ? 'Showing all partner hospitals and affiliated specialist doctors'
                  : isNearestFallback
                  ? `No listed hospital directly inside ${selectedCity} — showing closest regional hospitals sorted by distance`
                  : `Showing verified hospitals and affiliated specialist doctors in ${selectedCity}`}
              </p>
            </div>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary-50 text-primary-700 border border-primary-200 self-start sm:self-auto">
              {locationHospitals.length} Hospital{locationHospitals.length !== 1 ? 's' : ''} Found
            </span>
          </div>

          <div className="space-y-6">
            {locationHospitals.map((hospital) => (
              <motion.div
                key={hospital.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-6 border border-gray-200 shadow-sm hover:border-primary-300 transition-all"
              >
                {/* Hospital Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-gray-100 gap-3">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-gray-900 text-lg">{hospital.name}</h3>
                        <span className="badge badge-green text-xs">{hospital.city}</span>
                        {hospital.distance != null && hospital.distance > 0 && (
                          <span className="badge bg-blue-50 text-blue-700 text-xs">
                            ~{hospital.distance} km away
                          </span>
                        )}
                        <span className="text-xs text-gray-500">({hospital.type})</span>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-xs text-gray-600 flex-wrap">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gray-400" />
                          {hospital.address}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-gray-400" />
                          {hospital.phone}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="text-xs font-bold text-amber-800">{hospital.rating}</span>
                    </div>
                    <button
                      onClick={() => navigate(`/patient/search?q=${encodeURIComponent(hospital.name)}`)}
                      className="text-xs font-semibold text-primary-600 hover:text-primary-700 whitespace-nowrap"
                    >
                      Search All →
                    </button>
                  </div>
                </div>

                {/* Hospital Affiliated Doctors */}
                <div className="mt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
                    <Stethoscope className="w-3.5 h-3.5 text-primary-600" />
                    Specialist Doctors at this Hospital ({hospital.doctors.length})
                  </h4>

                  {hospital.doctors.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {hospital.doctors.map((doctor) => {
                        const specialtyObj = specialties.find((s) => s.id === doctor.specialty);
                        return (
                          <div
                            key={doctor.id}
                            className="bg-gray-50/80 hover:bg-white rounded-xl p-3.5 border border-gray-200 hover:border-primary-400 hover:shadow-sm transition-all flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-9 h-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                                    {doctor.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                                  </div>
                                  <div>
                                    <h5 className="font-bold text-gray-900 text-sm leading-tight flex items-center gap-1">
                                      {doctor.name}
                                      {doctor.verified && (
                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100 flex-shrink-0" />
                                      )}
                                    </h5>
                                    <p className="text-xs font-medium text-primary-600 mt-0.5">
                                      {language === 'kn' && specialtyLabelsKn[doctor.specialty]
                                        ? specialtyLabelsKn[doctor.specialty]
                                        : specialtyObj?.name || doctor.specialty}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      startCall({
                                        peerId: doctor.id,
                                        peerName: doctor.name,
                                        peerSubtitle: specialtyObj?.name || doctor.specialty,
                                        mode: 'audio',
                                      })
                                    }
                                    className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                                    title={`Call ${doctor.name}`}
                                  >
                                    <Phone className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      startCall({
                                        peerId: doctor.id,
                                        peerName: doctor.name,
                                        peerSubtitle: specialtyObj?.name || doctor.specialty,
                                        mode: 'video',
                                      })
                                    }
                                    className="p-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                                    title={`Video Call ${doctor.name}`}
                                  >
                                    <Video className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              <p className="text-[11px] text-gray-500 mt-2 line-clamp-1">
                                {doctor.qualifications} • {doctor.experience} yrs exp
                              </p>
                            </div>

                            <div className="mt-3 pt-2.5 border-t border-gray-200/60 flex items-center justify-between">
                              <span className="text-xs font-bold text-gray-900">
                                ₹{doctor.consultationFee}{' '}
                                <span className="text-[10px] text-gray-400 font-normal">fee</span>
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => navigate(`/patient/doctor/${doctor.id}`)}
                                  className="text-[11px] px-2.5 py-1 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 font-medium transition-colors"
                                >
                                  {t('common.profile')}
                                </button>
                                <button
                                  onClick={() => navigate(`/patient/book/${doctor.id}`)}
                                  className="text-[11px] px-3 py-1 rounded-md bg-accent-500 hover:bg-accent-600 text-white font-semibold transition-colors shadow-xs"
                                >
                                  {t('common.bookSlot')}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 py-2">
                      No doctors currently listed for this hospital.
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Medical Specialties Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{t('patient.browseSpecialty')}</h2>
              <p className="text-xs sm:text-sm text-gray-500">
                {t('patient.browseSpecialtySub')}
              </p>
            </div>
            <button
              onClick={() => navigate('/patient/search')}
              className="text-xs sm:text-sm font-semibold text-primary-700 hover:text-primary-800 flex items-center gap-1"
            >
              {t('common.seeAll')} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {specialties.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.03, y: -2 }}
                onClick={() => handleSpecialtyClick(item.id)}
                className="card p-4 text-center cursor-pointer border border-gray-100 hover:border-primary-400 hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 text-xs sm:text-sm">
                  {language === 'kn' && specialtyLabelsKn[item.id] ? specialtyLabelsKn[item.id] : item.name}
                </h3>
                <p className="text-[11px] text-gray-400 mt-1 line-clamp-1">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recommended Specialists */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {selectedCity ? `${t('patient.recommendedNear')} ${selectedCity}` : t('patient.recommendedNearby')}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                {t('patient.recommendedSub')}
              </p>
            </div>
            <button
              onClick={() => navigate('/patient/search')}
              className="text-xs sm:text-sm font-semibold text-primary-700 hover:text-primary-800 flex items-center gap-1"
            >
              {t('patient.viewAllDoctors')} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recommendedDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} distance={doctor.distance} />
            ))}
          </div>
        </div>

        {/* Trust & Guarantee Banner */}
        <div className="rounded-2xl p-6 bg-gray-50 border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm sm:text-base">{t('patient.trustTitle')}</h4>
              <p className="text-xs text-gray-500 mt-0.5">
                {t('patient.trustDesc')}
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate('/patient/search')}
            className="btn-primary text-xs sm:text-sm whitespace-nowrap"
          >
            {t('patient.findDoctorNow')}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
