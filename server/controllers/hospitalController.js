const hospitalsData = [
  {
    id: 'h1',
    name: 'City Care Hospital',
    address: '45, MG Road, Dharwad',
    city: 'Dharwad',
    state: 'Karnataka',
    pincode: '580001',
    phone: '+91 836 244 1000',
    lat: 15.4589,
    lng: 75.0078,
    type: 'Multi-Specialty Hospital',
    rating: 4.3,
  },
  {
    id: 'h2',
    name: 'LifeLine Medical Centre',
    address: '12, Station Road, Hubli',
    city: 'Hubli',
    state: 'Karnataka',
    pincode: '580020',
    phone: '+91 836 235 2000',
    lat: 15.3647,
    lng: 75.124,
    type: 'Multi-Specialty Hospital',
    rating: 4.5,
  },
  {
    id: 'h3',
    name: 'Green Valley Hospital',
    address: '78, College Road, Belgaum',
    city: 'Belgaum',
    state: 'Karnataka',
    pincode: '590001',
    phone: '+91 831 246 3000',
    lat: 15.8497,
    lng: 74.4977,
    type: 'General Hospital',
    rating: 4.1,
  },
  {
    id: 'h4',
    name: 'Sunrise Health Clinic',
    address: '23, Market Road, Davangere',
    city: 'Davangere',
    state: 'Karnataka',
    pincode: '577001',
    phone: '+91 819 223 4000',
    lat: 14.4644,
    lng: 75.9218,
    type: 'Clinic',
    rating: 4.0,
  },
  {
    id: 'h5',
    name: 'Sai Specialty Hospital',
    address: '56, Ring Road, Gulbarga',
    city: 'Gulbarga',
    state: 'Karnataka',
    pincode: '585101',
    phone: '+91 847 227 5000',
    lat: 17.3297,
    lng: 76.8343,
    type: 'Specialty Hospital',
    rating: 4.2,
  },
  {
    id: 'h6',
    name: 'Patel Nursing Home',
    address: '9, Gandhi Chowk, Sangli',
    city: 'Sangli',
    state: 'Maharashtra',
    pincode: '416416',
    phone: '+91 233 267 6000',
    lat: 16.8524,
    lng: 74.5815,
    type: 'Nursing Home',
    rating: 3.9,
  },
];

export const hospitalsStore = new Map(hospitalsData.map((h) => [h.id, h]));

export async function getHospitals(req, res) {
  try {
    const { city } = req.query;
    let list = Array.from(hospitalsStore.values());
    if (city) {
      list = list.filter((h) => h.city.toLowerCase() === city.toLowerCase());
    }
    return res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error retrieving hospitals.' });
  }
}

export async function getHospitalById(req, res) {
  try {
    const hosp = hospitalsStore.get(req.params.id);
    if (!hosp) {
      return res.status(404).json({ success: false, message: 'Hospital not found.' });
    }
    return res.json({ success: true, data: hosp });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error retrieving hospital.' });
  }
}

export async function createHospital(req, res) {
  try {
    const { name, city, address, phone, type, pincode, state } = req.body;
    if (!name || !city) {
      return res.status(400).json({ success: false, message: 'Name and city are required.' });
    }

    const id = `h-${Date.now()}`;
    const newHospital = {
      id,
      name,
      city,
      state: state || 'Karnataka',
      address: address || '',
      pincode: pincode || '',
      phone: phone || '',
      type: type || 'General Hospital',
      rating: 4.0,
      lat: 15.4,
      lng: 75.0,
    };

    hospitalsStore.set(id, newHospital);
    return res.status(201).json({ success: true, message: 'Hospital created.', data: newHospital });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error creating hospital.' });
  }
}

export async function updateHospital(req, res) {
  try {
    const hosp = hospitalsStore.get(req.params.id);
    if (!hosp) {
      return res.status(404).json({ success: false, message: 'Hospital not found.' });
    }

    Object.assign(hosp, req.body);
    return res.json({ success: true, message: 'Hospital updated.', data: hosp });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error updating hospital.' });
  }
}

export async function deleteHospital(req, res) {
  try {
    if (!hospitalsStore.has(req.params.id)) {
      return res.status(404).json({ success: false, message: 'Hospital not found.' });
    }
    hospitalsStore.delete(req.params.id);
    return res.json({ success: true, message: 'Hospital deleted.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error deleting hospital.' });
  }
}

