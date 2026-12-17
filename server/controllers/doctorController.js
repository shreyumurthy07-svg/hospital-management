import { hospitalsStore } from './hospitalController.js';

// Seed demo doctors list
const doctorsData = [
  {
    id: 'd1',
    name: 'Dr. Ananya Sharma',
    specialty: 'cardiology',
    qualifications: 'MBBS, MD (Cardiology), DM',
    experience: 14,
    hospitalId: 'h1',
    consultationFee: 800,
    bio: 'Experienced cardiologist specializing in interventional cardiology and heart failure management. Committed to providing quality cardiac care in tier-2 cities.',
    verified: true,
    rating: 4.8,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Kannada'],
  },
  {
    id: 'd2',
    name: 'Dr. Rajesh Kumar',
    specialty: 'neurology',
    qualifications: 'MBBS, MD (Neurology)',
    experience: 10,
    hospitalId: 'h2',
    consultationFee: 700,
    bio: 'Neurologist with expertise in headache disorders, epilepsy, and stroke management.',
    verified: true,
    rating: 4.6,
    consultationModes: ['in-person'],
    languages: ['English', 'Hindi'],
  },
  {
    id: 'd3',
    name: 'Dr. Priya Desai',
    specialty: 'dermatology',
    qualifications: 'MBBS, MD (Dermatology)',
    experience: 8,
    hospitalId: 'h1',
    consultationFee: 600,
    bio: 'Dermatologist specializing in clinical dermatology, cosmetic procedures, and skin allergy management.',
    verified: true,
    rating: 4.7,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Kannada', 'Marathi'],
  },
  {
    id: 'd4',
    name: 'Dr. Vikram Patil',
    specialty: 'orthopedics',
    qualifications: 'MBBS, MS (Orthopedics)',
    experience: 16,
    hospitalId: 'h3',
    consultationFee: 900,
    bio: 'Orthopedic surgeon specializing in joint replacement, sports injuries, and spine surgery.',
    verified: true,
    rating: 4.5,
    consultationModes: ['in-person'],
    languages: ['English', 'Hindi', 'Kannada'],
  },
  {
    id: 'd5',
    name: 'Dr. Meena Iyer',
    specialty: 'pediatrics',
    qualifications: 'MBBS, MD (Pediatrics), Fellowship in Neonatology',
    experience: 12,
    hospitalId: 'h2',
    consultationFee: 500,
    bio: 'Pediatrician with special interest in newborn care and childhood vaccinations.',
    verified: true,
    rating: 4.9,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Tamil'],
  },
  {
    id: 'd6',
    name: 'Dr. Sunita Rao',
    specialty: 'gynecology',
    qualifications: 'MBBS, MS (OBG), DNB',
    experience: 18,
    hospitalId: 'h4',
    consultationFee: 700,
    bio: "Experienced gynecologist and obstetrician providing comprehensive women's health care.",
    verified: true,
    rating: 4.6,
    consultationModes: ['in-person'],
    languages: ['English', 'Hindi', 'Kannada'],
  },
  {
    id: 'd7',
    name: 'Dr. Arjun Reddy',
    specialty: 'ophthalmology',
    qualifications: 'MBBS, MS (Ophthalmology)',
    experience: 9,
    hospitalId: 'h5',
    consultationFee: 550,
    bio: 'Ophthalmologist specializing in cataract surgery, glaucoma management, and diabetic retinopathy.',
    verified: true,
    rating: 4.4,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Telugu'],
  },
  {
    id: 'd8',
    name: 'Dr. Kavitha Nair',
    specialty: 'ent',
    qualifications: 'MBBS, MS (ENT)',
    experience: 7,
    hospitalId: 'h1',
    consultationFee: 600,
    bio: 'ENT specialist with expertise in sinus surgery, hearing disorders, and throat conditions.',
    verified: false,
    rating: 4.3,
    consultationModes: ['in-person'],
    languages: ['English', 'Hindi', 'Malayalam'],
  },
];

export const doctorsStore = new Map(doctorsData.map((d) => [d.id, d]));

export async function getDoctors(req, res) {
  try {
    const { specialty, city, q, maxFee, mode, verified, sortBy } = req.query;

    let results = Array.from(doctorsStore.values()).map((doc) => {
      const hospital = hospitalsStore.get(doc.hospitalId) || null;
      return { ...doc, hospital };
    });

    if (q) {
      const query = q.toLowerCase();
      results = results.filter(
        (doc) =>
          doc.name.toLowerCase().includes(query) ||
          doc.specialty.toLowerCase().includes(query) ||
          doc.hospital?.name.toLowerCase().includes(query) ||
          doc.hospital?.city.toLowerCase().includes(query)
      );
    }

    if (specialty) {
      results = results.filter((doc) => doc.specialty === specialty);
    }

    if (city) {
      results = results.filter(
        (doc) => doc.hospital?.city.toLowerCase() === city.toLowerCase()
      );
    }

    if (maxFee) {
      results = results.filter((doc) => doc.consultationFee <= Number(maxFee));
    }

    if (mode) {
      results = results.filter((doc) => doc.consultationModes?.includes(mode));
    }

    if (verified === 'true') {
      results = results.filter((doc) => doc.verified);
    }

    if (sortBy === 'fee-low') {
      results.sort((a, b) => a.consultationFee - b.consultationFee);
    } else if (sortBy === 'fee-high') {
      results.sort((a, b) => b.consultationFee - a.consultationFee);
    } else if (sortBy === 'experience') {
      results.sort((a, b) => b.experience - a.experience);
    } else if (sortBy === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    }

    return res.json({ success: true, count: results.length, data: results });
  } catch (error) {
    console.error('Error fetching doctors:', error);
    return res.status(500).json({ success: false, message: 'Server error retrieving doctors.' });
  }
}

export async function getDoctorById(req, res) {
  try {
    const { id } = req.params;
    const doc = doctorsStore.get(id);

    if (!doc) {
      return res.status(404).json({ success: false, message: 'Doctor not found.' });
    }

    const hospital = hospitalsStore.get(doc.hospitalId) || null;
    return res.json({ success: true, data: { ...doc, hospital } });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error retrieving doctor.' });
  }
}

export async function updateDoctorProfile(req, res) {
  try {
    const doctorId = req.user.doctorId || req.user.uid;
    const doc = doctorsStore.get(doctorId);

    if (!doc) {
      return res.status(404).json({ success: false, message: 'Doctor profile not found.' });
    }

    const { consultationFee, bio, consultationModes, languages } = req.body;
    if (consultationFee) doc.consultationFee = Number(consultationFee);
    if (bio) doc.bio = bio;
    if (consultationModes) doc.consultationModes = consultationModes;
    if (languages) doc.languages = languages;

    return res.json({ success: true, message: 'Doctor profile updated.', data: doc });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error updating doctor profile.' });
  }
}

export async function updateAvailability(req, res) {
  try {
    const doctorId = req.user.doctorId || req.user.uid;
    const doc = doctorsStore.get(doctorId);

    if (!doc) {
      return res.status(404).json({ success: false, message: 'Doctor profile not found.' });
    }

    doc.availability = req.body.availability;
    return res.json({ success: true, message: 'Availability schedule saved.', data: doc.availability });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error updating availability.' });
  }
}

