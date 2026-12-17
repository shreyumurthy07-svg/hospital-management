import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  X,
  SlidersHorizontal,
  RotateCcw,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import DoctorCard from '../../components/patient/DoctorCard';
import LocationSelector from '../../components/common/LocationSelector';
import { useGeolocation } from '../../hooks/useGeolocation';
import {
  getSpecialties,
  getHospitals,
  searchDoctors,
  normalizeCityName,
  resolveCityCoords,
  resolveKarnatakaDistrict,
  KARNATAKA_DISTRICTS,
} from '../../data/demoData';

export default function DoctorSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    location,
    city: savedCity,
    isLive,
    loading: geoLoading,
    requestLocation,
    setManualLocation,
  } = useGeolocation();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedSpecialty, setSelectedSpecialty] = useState(searchParams.get('specialty') || '');
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || '');
  const [consultationMode, setConsultationMode] = useState('');
  const [maxFee, setMaxFee] = useState(1500);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('rating');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const specialtiesList = useMemo(() => getSpecialties(), []);
  const hospitalsList = useMemo(() => getHospitals(), []);

  // Sync state if query params change
  useEffect(() => {
    const qParam = searchParams.get('q');
    const specParam = searchParams.get('specialty');
    const cityParam = searchParams.get('city');
    if (qParam !== null) setQuery(qParam);
    if (specParam !== null) setSelectedSpecialty(specParam);
    if (cityParam !== null) setSelectedCity(cityParam);
  }, [searchParams]);

  // Unique cities & all 31 Karnataka districts
  const availableCities = useMemo(() => {
    const set = new Set(KARNATAKA_DISTRICTS.map((d) => d.name));
    hospitalsList.forEach((h) => {
      if (h.city) set.add(h.city);
    });
    return Array.from(set).sort();
  }, [hospitalsList]);

  // Coordinates for distance calculation (use selectedCity if chosen, else saved location)
  const activeCoords = useMemo(() => {
    if (selectedCity) {
      return resolveCityCoords(selectedCity) || location;
    }
    return location || (savedCity ? resolveCityCoords(savedCity) : null);
  }, [selectedCity, location, savedCity]);

  // Filter and sort results; if a custom city has no direct doctors, show nearest regional doctors sorted by distance
  const { filteredDoctors, usingNearestFallback } = useMemo(() => {
    const direct = searchDoctors(query, {
      specialty: selectedSpecialty,
      city: selectedCity,
      maxFee: Number(maxFee),
      consultationMode: consultationMode || undefined,
      verifiedOnly,
      sortBy,
      userLocation: activeCoords,
    });

    if (direct.length > 0 || !selectedCity) {
      return { filteredDoctors: direct, usingNearestFallback: false };
    }

    // Check if there are no hospitals in the searched city/district at all
    const cityNorm = normalizeCityName(selectedCity).toLowerCase();
    const distNorm = (resolveKarnatakaDistrict(selectedCity) || '').toLowerCase();
    const hasHospitalInCity = hospitalsList.some((h) => {
      const hc = normalizeCityName(h.city).toLowerCase();
      const hd = (h.district || '').toLowerCase();
      return hc === cityNorm || hd === cityNorm || (distNorm && hd === distNorm);
    });

    if (!hasHospitalInCity) {
      const nearest = searchDoctors(query, {
        specialty: selectedSpecialty,
        city: '',
        maxFee: Number(maxFee),
        consultationMode: consultationMode || undefined,
        verifiedOnly,
        sortBy: activeCoords ? 'distance' : sortBy,
        userLocation: activeCoords,
      });
      return { filteredDoctors: nearest, usingNearestFallback: nearest.length > 0 };
    }

    return { filteredDoctors: direct, usingNearestFallback: false };
  }, [
    query,
    selectedSpecialty,
    selectedCity,
    consultationMode,
    maxFee,
    verifiedOnly,
    sortBy,
    activeCoords,
    hospitalsList,
  ]);

  const handleLocationPickerChange = (newCity) => {
    setManualLocation(newCity);
    setSelectedCity(newCity);
    if (newCity) {
      setSortBy('distance');
    }
  };

  const handleDetectLocation = async () => {
    const detected = await requestLocation();
    if (detected?.city) {
      setSelectedCity(detected.city);
      setSortBy('distance');
    }
  };

  const handleResetFilters = () => {
    setQuery('');
    setSelectedSpecialty('');
    setSelectedCity('');
    setConsultationMode('');
    setMaxFee(1500);
    setVerifiedOnly(false);
    setSortBy('rating');
    setSearchParams({});
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = {};
    if (query) params.q = query;
    if (selectedSpecialty) params.specialty = selectedSpecialty;
    if (selectedCity) params.city = selectedCity;
    setSearchParams(params);
  };

  return (
    <DashboardLayout role="patient">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Header & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900">
              Find Specialist Doctors
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Search verified and newly registered specialists across cities, district hospitals, and clinics.
            </p>
          </div>
          <div className="relative z-30">
            <LocationSelector
              currentCity={selectedCity || savedCity}
              onLocationChange={handleLocationPickerChange}
              onRequestGeolocation={handleDetectLocation}
              isLoading={geoLoading}
              isLive={isLive && !selectedCity}
            />
          </div>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search doctors by name, specialty, city, or hospital..."
              className="input-field pl-11"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button type="submit" className="btn-primary flex items-center gap-2">
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Search</span>
          </button>
          <button
            type="button"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="btn-secondary lg:hidden flex items-center gap-2 px-3 sm:px-4"
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
          </button>
        </form>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0 card p-5 space-y-5 bg-white border border-gray-100">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2 font-bold text-gray-900 text-base">
                <SlidersHorizontal className="w-4 h-4 text-primary-600" />
                Filters
              </div>
              <button
                onClick={handleResetFilters}
                className="text-xs text-primary-600 hover:text-primary-800 flex items-center gap-1 font-medium"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Specialty Filter */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                Specialty
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="input-field py-2 text-sm"
              >
                <option value="">All Specialties</option>
                {specialtiesList.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.icon} {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* City / Location Filter */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                City / Town
              </label>
              <select
                value={availableCities.includes(selectedCity) ? selectedCity : ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedCity(val);
                  if (val) setManualLocation(val);
                }}
                className="input-field py-2 text-sm"
              >
                <option value="">All Locations</option>
                {availableCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {selectedCity && !availableCities.includes(selectedCity) && (
                <p className="mt-1.5 text-xs text-primary-700 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> Active location: {selectedCity}
                </p>
              )}
            </div>

            {/* Consultation Mode */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                Consultation Mode
              </label>
              <div className="grid grid-cols-3 gap-1 bg-gray-100 p-1 rounded-xl text-xs font-medium text-center">
                <button
                  type="button"
                  onClick={() => setConsultationMode('')}
                  className={`py-1.5 rounded-lg transition-all ${
                    consultationMode === '' ? 'bg-white shadow text-primary-700' : 'text-gray-600'
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setConsultationMode('in-person')}
                  className={`py-1.5 rounded-lg transition-all ${
                    consultationMode === 'in-person' ? 'bg-white shadow text-primary-700' : 'text-gray-600'
                  }`}
                >
                  Clinic
                </button>
                <button
                  type="button"
                  onClick={() => setConsultationMode('online')}
                  className={`py-1.5 rounded-lg transition-all ${
                    consultationMode === 'online' ? 'bg-white shadow text-primary-700' : 'text-gray-600'
                  }`}
                >
                  Online
                </button>
              </div>
            </div>

            {/* Max Fee Slider */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                <span>Max Fee</span>
                <span className="text-primary-600 font-bold">₹{maxFee}</span>
              </div>
              <input
                type="range"
                min="300"
                max="1500"
                step="50"
                value={maxFee}
                onChange={(e) => setMaxFee(e.target.value)}
                className="w-full accent-primary-600"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>₹300</span>
                <span>₹1500</span>
              </div>
            </div>

            {/* Verified Only Toggle */}
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="rounded text-primary-600 focus:ring-primary-500 h-4 w-4"
                />
                <span className="text-sm font-medium text-gray-700">Verified Doctors Only</span>
              </label>
            </div>
          </aside>

          {/* Results Area */}
          <div className="flex-1 w-full space-y-4">
            {usingNearestFallback && selectedCity && (
              <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-xl px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-3">
                <span>
                  No specialists listed directly inside <strong>{selectedCity}</strong>. Showing nearest regional specialists sorted by distance.
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCity('')}
                  className="text-xs font-semibold underline whitespace-nowrap"
                >
                  Show All Cities
                </button>
              </div>
            )}

            {/* Results Count & Sort Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-gray-100">
              <span className="text-sm font-medium text-gray-600">
                Found <strong className="text-gray-900">{filteredDoctors.length}</strong> specialist doctors
              </span>

              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500 text-xs sm:text-sm">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 font-medium text-gray-800"
                >
                  <option value="rating">Highest Rated</option>
                  {activeCoords && <option value="distance">Nearest to Location</option>}
                  <option value="experience">Most Experienced</option>
                  <option value="fee-low">Fee: Low to High</option>
                  <option value="fee-high">Fee: High to Low</option>
                </select>
              </div>
            </div>

            {/* Empty State */}
            {filteredDoctors.length === 0 ? (
              <div className="card p-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gray-100 text-gray-400 mx-auto flex items-center justify-center">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No Specialists Match Your Criteria</h3>
                <p className="text-sm text-gray-500 max-w-md mx-auto">
                  Try adjusting your filters, clearing your search query, or expanding the city radius to nearby district centers.
                </p>
                <button onClick={handleResetFilters} className="btn-secondary text-sm">
                  Clear All Filters
                </button>
              </div>
            ) : (
              /* Doctor Cards Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredDoctors.map((doc) => (
                  <DoctorCard key={doc.id} doctor={doc} distance={doc.distance} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Filters Modal */}
        <AnimatePresence>
          {showMobileFilters && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowMobileFilters(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                className="relative ml-auto w-full max-w-xs bg-white h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                    <span className="font-bold text-gray-900 text-lg">Filters</span>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="p-1 rounded-lg text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Specialty */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-2">
                      Specialty
                    </label>
                    <select
                      value={selectedSpecialty}
                      onChange={(e) => setSelectedSpecialty(e.target.value)}
                      className="input-field py-2 text-sm"
                    >
                      <option value="">All Specialties</option>
                      {specialtiesList.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-2">
                      City
                    </label>
                    <select
                      value={availableCities.includes(selectedCity) ? selectedCity : ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedCity(val);
                        if (val) setManualLocation(val);
                      }}
                      className="input-field py-2 text-sm"
                    >
                      <option value="">All Locations</option>
                      {availableCities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Fee */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-gray-700 uppercase mb-2">
                      <span>Max Fee</span>
                      <span className="text-primary-600 font-bold">₹{maxFee}</span>
                    </div>
                    <input
                      type="range"
                      min="300"
                      max="1500"
                      step="50"
                      value={maxFee}
                      onChange={(e) => setMaxFee(e.target.value)}
                      className="w-full accent-primary-600"
                    />
                  </div>

                  {/* Verified */}
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={verifiedOnly}
                      onChange={(e) => setVerifiedOnly(e.target.checked)}
                      className="rounded text-primary-600"
                    />
                    <span className="text-sm font-medium text-gray-700">Verified Doctors Only</span>
                  </label>
                </div>

                <div className="pt-6 border-t border-gray-100 flex gap-2">
                  <button onClick={handleResetFilters} className="btn-secondary flex-1 text-xs py-2.5">
                    Reset
                  </button>
                  <button onClick={() => setShowMobileFilters(false)} className="btn-primary flex-1 text-xs py-2.5">
                    Apply
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
