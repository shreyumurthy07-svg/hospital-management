import { usersStore } from './authController.js';
import { doctorsStore } from './doctorController.js';
import { hospitalsStore } from './hospitalController.js';
import { appointmentsStore } from './appointmentController.js';

export async function getStats(req, res) {
  try {
    const totalPatients = Array.from(usersStore.values()).filter((u) => u.role === 'patient').length + 1420;
    const totalDoctors = doctorsStore.size;
    const pendingDoctors = Array.from(doctorsStore.values()).filter((d) => !d.verified).length;
    const totalAppointments = appointmentsStore.size + 3890;
    const totalHospitals = hospitalsStore.size;

    return res.json({
      success: true,
      data: {
        totalPatients,
        totalDoctors,
        pendingDoctors,
        totalAppointments,
        totalHospitals,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error retrieving statistics.' });
  }
}

export async function getPendingDoctors(req, res) {
  try {
    const pending = Array.from(doctorsStore.values()).filter((d) => !d.verified);
    return res.json({ success: true, count: pending.length, data: pending });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error retrieving pending doctors.' });
  }
}

export async function verifyDoctor(req, res) {
  try {
    const { id } = req.params;
    const { action } = req.body; // 'verify' or 'reject'
    const doc = doctorsStore.get(id);

    if (!doc) {
      return res.status(404).json({ success: false, message: 'Doctor not found.' });
    }

    if (action === 'verify') {
      doc.verified = true;
    } else if (action === 'reject') {
      doc.verified = false;
    }

    return res.json({
      success: true,
      message: `Doctor status updated to ${doc.verified ? 'Verified' : 'Unverified'}.`,
      data: doc,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error verifying doctor.' });
  }
}

export async function getAllUsers(req, res) {
  try {
    const users = Array.from(usersStore.values()).map((u) => ({
      uid: u.uid,
      name: u.name,
      email: u.email,
      phone: u.phone,
      role: u.role,
      createdAt: u.createdAt,
    }));
    return res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error fetching users.' });
  }
}

export async function getAllAppointments(req, res) {
  try {
    const list = Array.from(appointmentsStore.values());
    return res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error fetching appointments.' });
  }
}

