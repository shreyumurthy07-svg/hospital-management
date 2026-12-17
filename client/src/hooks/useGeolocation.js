import { useState, useEffect, useCallback } from 'react';
import {
  normalizeCityName,
  resolveCityCoords,
  geocodeCityOnline,
  resolveKarnatakaDistrict,
  findNearestKarnatakaDistrict,
} from '../data/demoData';

const LOCATION_STORAGE_KEY = 'mediconnect_location';
const DEFAULT_LOCATION = {
  city: 'Dharwad',
  coords: { lat: 15.4589, lng: 75.0078 },
  isLive: false,
};

function loadSavedLocation() {
  try {
    const raw = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.city === 'string') {
        return {
          city: parsed.city,
          coords: parsed.coords || resolveCityCoords(parsed.city),
          isLive: Boolean(parsed.isLive),
        };
      }
    }
  } catch {
    // ignore storage read error
  }
  return DEFAULT_LOCATION;
}

function persistLocation(city, coords, isLive = false) {
  try {
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify({ city, coords, isLive }));
  } catch {
    // ignore
  }
}

function isWithinKarnatakaBounds(lat, lng) {
  return lat >= 11.4 && lat <= 18.6 && lng >= 73.8 && lng <= 78.7;
}

export function useGeolocation() {
  const initial = loadSavedLocation();
  const [location, setLocation] = useState(initial.coords);
  const [city, setCity] = useState(initial.city);
  const [isLive, setIsLive] = useState(initial.isLive);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  // Ensure coordinates stay resolved if only city name is present
  useEffect(() => {
    let active = true;
    if (city && !location) {
      const localCoords = resolveCityCoords(city);
      if (localCoords) {
        setLocation(localCoords);
        persistLocation(city, localCoords, isLive);
      } else {
        geocodeCityOnline(city).then((onlineCoords) => {
          if (active && onlineCoords) {
            const clean = { lat: onlineCoords.lat, lng: onlineCoords.lng };
            setLocation(clean);
            persistLocation(city, clean, isLive);
          }
        });
      }
    }
    return () => {
      active = false;
    };
  }, [city, location, isLive]);

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return Promise.resolve(null);
    }

    setLoading(true);
    setError(null);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setLocation(coords);

          let detectedDistrict = '';
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${coords.lat}&lon=${coords.lng}&format=json&addressdetails=1`
            );
            const data = await res.json();
            const addr = data.address || {};

            // Prefer official district fields first so live location resolves to patient's district
            const candidates = [
              addr.state_district,
              addr.county,
              addr.city,
              addr.town,
              addr.village,
            ].filter(Boolean);

            for (const candidate of candidates) {
              const kaDist = resolveKarnatakaDistrict(candidate);
              if (kaDist) {
                detectedDistrict = kaDist;
                break;
              }
            }

            if (!detectedDistrict) {
              if (isWithinKarnatakaBounds(coords.lat, coords.lng)) {
                detectedDistrict = findNearestKarnatakaDistrict(coords.lat, coords.lng).district;
              } else {
                const rawName = candidates[0] || 'Current Location';
                detectedDistrict = normalizeCityName(rawName) || rawName;
              }
            }
          } catch {
            if (isWithinKarnatakaBounds(coords.lat, coords.lng)) {
              detectedDistrict = findNearestKarnatakaDistrict(coords.lat, coords.lng).district;
            } else {
              detectedDistrict = 'Current Location';
            }
          }

          setCity(detectedDistrict);
          setIsLive(true);
          persistLocation(detectedDistrict, coords, true);
          setLoading(false);
          resolve({ city: detectedDistrict, coords, isLive: true });
        },
        (err) => {
          setLoading(false);
          if (err.code === 1) {
            setPermissionDenied(true);
            setError('Location permission denied. Please allow location access or select your district manually.');
          } else {
            setError('Unable to detect live GPS location. Please select your Karnataka district manually.');
          }
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  }, []);

  // Auto-refresh live location silently if browser permission is already granted
  useEffect(() => {
    if (navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((status) => {
          if (status.state === 'granted' && !localStorage.getItem(LOCATION_STORAGE_KEY)) {
            requestLocation();
          }
        })
        .catch(() => {});
    }
  }, [requestLocation]);

  const setManualLocation = useCallback(async (cityName, coords = null) => {
    const trimmed = (cityName || '').trim();
    if (!trimmed) {
      setCity('');
      setLocation(null);
      setIsLive(false);
      setError(null);
      setPermissionDenied(false);
      persistLocation('', null, false);
      return;
    }

    const kaDist = resolveKarnatakaDistrict(trimmed);
    const normalized = kaDist && !['hubli', 'hubballi', 'dharwad'].includes(trimmed.toLowerCase())
      ? kaDist
      : normalizeCityName(trimmed);
    const resolvedCoords = coords || resolveCityCoords(normalized);
    setCity(normalized);
    setLocation(resolvedCoords);
    setIsLive(false);
    setError(null);
    setPermissionDenied(false);
    persistLocation(normalized, resolvedCoords, false);

    if (!resolvedCoords) {
      setLoading(true);
      const online = await geocodeCityOnline(trimmed);
      setLoading(false);
      if (online) {
        const cleanCoords = { lat: online.lat, lng: online.lng };
        setLocation(cleanCoords);
        persistLocation(normalized, cleanCoords, false);
      }
    }
  }, []);

  return {
    location,
    city,
    isLive,
    loading,
    error,
    permissionDenied,
    requestLocation,
    setManualLocation,
  };
}
