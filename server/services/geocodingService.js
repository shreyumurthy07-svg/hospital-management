// ============================================================
// MediConnect — Geocoding Service
// Uses Nominatim (OpenStreetMap) for free geocoding.
// ============================================================

import axios from 'axios';

const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org';
const USER_AGENT = 'MediConnect/1.0 (healthcare-demo)';

/**
 * Reverse geocode coordinates into a structured address.
 *
 * @param {number} lat – Latitude
 * @param {number} lng – Longitude
 * @returns {Promise<{city: string, state: string, country: string, displayName: string}>}
 */
export async function reverseGeocode(lat, lng) {
  try {
    const response = await axios.get(`${NOMINATIM_BASE}/reverse`, {
      params: {
        format: 'json',
        lat,
        lon: lng,
        zoom: 14,
        addressdetails: 1,
      },
      headers: { 'User-Agent': USER_AGENT },
      timeout: 5000,
    });

    const { address = {}, display_name = '' } = response.data;

    return {
      city: address.city || address.town || address.village || address.county || '',
      state: address.state || '',
      country: address.country || '',
      displayName: display_name,
    };
  } catch (error) {
    console.warn('⚠️  Reverse geocoding failed:', error.message);
    return {
      city: '',
      state: '',
      country: '',
      displayName: `${lat}, ${lng}`,
    };
  }
}

/**
 * Forward geocode a location name to coordinates.
 *
 * @param {string} query – City, town, or address to search
 * @returns {Promise<{lat: number, lng: number, displayName: string} | null>}
 */
export async function searchLocation(query) {
  try {
    const response = await axios.get(`${NOMINATIM_BASE}/search`, {
      params: {
        format: 'json',
        q: query,
        limit: 1,
        addressdetails: 1,
      },
      headers: { 'User-Agent': USER_AGENT },
      timeout: 5000,
    });

    if (!response.data || response.data.length === 0) {
      return null;
    }

    const result = response.data[0];
    return {
      lat: parseFloat(result.lat),
      lng: parseFloat(result.lon),
      displayName: result.display_name,
    };
  } catch (error) {
    console.warn('⚠️  Forward geocoding failed:', error.message);
    return null;
  }
}

export default { reverseGeocode, searchLocation };
