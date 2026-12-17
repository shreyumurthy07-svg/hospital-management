import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MapPin, Navigation, Search, ChevronDown, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  getHospitals,
  KARNATAKA_DISTRICTS,
  normalizeCityName,
  resolveKarnatakaDistrict,
} from '../../data/demoData';

const QUICK_PICKS = [
  'Shivamogga',
  'Dharwad',
  'Hubli',
  'Belagavi',
  'Bengaluru Urban',
  'Dakshina Kannada',
  'Mysuru',
  'Davanagere',
  'Kalaburagi',
];

export default function LocationSelector({
  currentCity,
  onLocationChange,
  onRequestGeolocation,
  isLoading = false,
  isLive = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [detectingLocation, setDetectingLocation] = useState(false);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Combine all 31 Karnataka districts with any additional hospital cities (e.g. Hubli, Sangli)
  const allLocations = useMemo(() => {
    const hospitals = getHospitals();
    const set = new Set(KARNATAKA_DISTRICTS.map((d) => d.name));
    hospitals.forEach((h) => {
      if (h.city) set.add(h.city);
      if (h.district) set.add(h.district);
    });
    return Array.from(set).sort();
  }, [isOpen]);

  // Filter districts/cities based on search query & aliases
  const filteredLocations = useMemo(() => {
    if (!searchQuery.trim()) return allLocations;
    const q = searchQuery.toLowerCase().trim();
    const qNorm = normalizeCityName(searchQuery).toLowerCase();
    const qDist = (resolveKarnatakaDistrict(searchQuery) || '').toLowerCase();

    return allLocations.filter((loc) => {
      const l = loc.toLowerCase();
      const distObj = KARNATAKA_DISTRICTS.find((d) => d.name === loc);
      const aliasMatch = distObj?.aliases?.some((a) => a.includes(q));
      return (
        l.includes(q) ||
        l.includes(qNorm) ||
        (qDist && l === qDist) ||
        Boolean(aliasMatch)
      );
    });
  }, [searchQuery, allLocations]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Focus input when dropdown opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSelectCity = (cityName) => {
    onLocationChange(cityName);
    setSearchQuery('');
    setIsOpen(false);
  };

  const handleApplySearch = () => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    if (filteredLocations.length === 1) {
      handleSelectCity(filteredLocations[0]);
    } else {
      const exact = filteredLocations.find(
        (c) =>
          c.toLowerCase() === trimmed.toLowerCase() ||
          c.toLowerCase() === (resolveKarnatakaDistrict(trimmed) || '').toLowerCase() ||
          c.toLowerCase() === normalizeCityName(trimmed).toLowerCase()
      );
      handleSelectCity(exact || trimmed);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleApplySearch();
    }
  };

  const handleDetectLocation = async () => {
    if (!onRequestGeolocation) return;
    setDetectingLocation(true);
    try {
      await onRequestGeolocation();
    } finally {
      setDetectingLocation(false);
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    onLocationChange('');
    setSearchQuery('');
    setIsOpen(false);
  };

  const busy = detectingLocation || isLoading;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors text-sm"
      >
        {busy ? (
          <Loader2 className="h-4 w-4 text-primary-600 animate-spin" />
        ) : (
          <MapPin className="h-4 w-4 text-primary-600" />
        )}
        <span className={currentCity ? 'text-gray-900 font-medium' : 'text-gray-400'}>
          {currentCity || 'All Locations'}
        </span>
        {isLive && currentCity && (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            LIVE
          </span>
        )}
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-80 sm:w-96 max-w-[90vw] bg-white rounded-2xl shadow-xl border border-gray-100 z-[60] overflow-hidden text-gray-800"
          >
            {/* Detect Live Location Button */}
            {onRequestGeolocation && (
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={detectingLocation}
                className="flex items-center gap-3 w-full px-4 py-3 text-left text-sm border-b border-gray-100 bg-emerald-50/50 hover:bg-emerald-50 transition-colors disabled:opacity-50"
              >
                {detectingLocation ? (
                  <Loader2 className="h-4 w-4 text-emerald-600 animate-spin" />
                ) : (
                  <Navigation className="h-4 w-4 text-emerald-600" />
                )}
                <div>
                  <span className="text-emerald-700 font-semibold block leading-tight">
                    {detectingLocation ? 'Locating your district...' : 'Use Live Location (Auto-detect District)'}
                  </span>
                  <span className="text-[11px] text-emerald-600/80">
                    Detects GPS coordinates and sets your Karnataka district
                  </span>
                </div>
              </button>
            )}

            {/* Search Input + Go Button */}
            <div className="px-3 py-2.5 border-b border-gray-100">
              <div className="flex items-center gap-1.5">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search Karnataka district or town..."
                    className="w-full pl-9 pr-7 py-2 text-sm text-gray-900 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={handleApplySearch}
                    className="px-3 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    Go
                  </button>
                )}
              </div>
            </div>

            {/* Popular District Quick Chips */}
            <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                Popular Karnataka Hubs
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PICKS.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => handleSelectCity(city)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                      currentCity?.toLowerCase() === city.toLowerCase()
                        ? 'bg-primary-600 text-white border-primary-600 font-semibold shadow-xs'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-primary-400 hover:text-primary-700'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* All 31 Karnataka Districts & Cities List */}
            <div className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
              All Karnataka Districts ({filteredLocations.length})
            </div>
            <div className="max-h-52 overflow-y-auto">
              {filteredLocations.length > 0 ? (
                filteredLocations.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => handleSelectCity(loc)}
                    className={`flex items-center gap-3 w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors ${
                      currentCity?.toLowerCase() === loc.toLowerCase()
                        ? 'bg-primary-50 text-primary-700 font-semibold'
                        : 'text-gray-700'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
                    <span>{loc}</span>
                    {currentCity?.toLowerCase() === loc.toLowerCase() && (
                      <span className="ml-auto text-primary-600 text-xs">Selected</span>
                    )}
                  </button>
                ))
              ) : (
                <div className="p-3 text-center space-y-2">
                  <p className="text-xs text-gray-500">
                    No predefined district match for &ldquo;{searchQuery.trim()}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectCity(searchQuery.trim())}
                    className="w-full text-xs py-2 px-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
                  >
                    Find Nearest Hospitals to &ldquo;{searchQuery.trim()}&rdquo;
                  </button>
                </div>
              )}
            </div>

            {/* Clear / All Locations */}
            {currentCity && (
              <div className="border-t border-gray-100 px-3 py-2">
                <button
                  type="button"
                  onClick={handleClear}
                  className="w-full text-center text-xs text-primary-600 hover:text-primary-700 font-medium py-1"
                >
                  Show All Locations
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
