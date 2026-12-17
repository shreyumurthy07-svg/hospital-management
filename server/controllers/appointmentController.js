import { sendAppointmentConfirmation } from '../services/smsService.js';
import { doctorsStore } from './doctorController.js';
import { hospitalsStore } from './hospitalController.js';

const initialAppointments = [
  {
    id: 'MC-AB12CD34',
    patientId: 'patient-demo',
    patientName: 'Demo Patient',
    patientPhone: '+91 98765 43210',
    doctorId: 'd1',
    doctorName: 'Dr. Ananya Sharma',
    specialty: 'Cardiologist',
    hospitalName: 'City Care Hospital',
    hospitalAddress: '45, MG Road, Dharwad',
    date: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    time: '10:00',
    consultationMode: 'in-person',
    fee: 800,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'MC-EF56GH78',
    patientId: 'patient-demo',
    patientName: 'Demo Patient',
    patientPhone: '+91 98765 43210',
    doctorId: 'd5',
    doctorName: 'Dr. Meena Iyer',
    specialty: 'Pediatrician',
    hospitalName: 'LifeLine Medical Centre',
    hospitalAddress: '12, Station Road, Hubli',
    date: new Date(Date.now() - 5 * 86400000).toISOString().split('T')[0],
    time: '14:30',
    consultationMode: 'online',
    fee: 500,
    status: 'completed',
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
];

export const appointmentsStore = new Map(initialAppointments.map((a) => [a.id, a]));

export async function createAppointment(req, res) {
  try {
    const { doctorId, date, time, consultationMode, notes, patientPhone } = req.body;

    if (!doctorId || !date || !time) {
      return res.status(400).json({ success: false, message: 'Doctor, date, and time slot are required.' });
    }

    const doctor = doctorsStore.get(doctorId);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found.' });
    }

    // Double-booking check: see if doctor already has a confirmed slot at that exact date and time
    const isDoubleBooked = Array.from(appointmentsStore.values()).some(
      (a) => a.doctorId === doctorId && a.date === date && a.time === time && a.status === 'confirmed'
    );

    if (isDoubleBooked) {
      return res.status(409).json({
        success: false,
        message: 'This time slot was just reserved by another patient. Please choose another slot.',
      });
    }

    const hospital = hospitalsStore.get(doctor.hospitalId);
    const appointmentId = `MC-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    const newAppointment = {
      id: appointmentId,
      patientId: req.user?.uid || 'patient-demo',
      patientName: req.user?.name || 'Patient',
      patientPhone: patientPhone || req.user?.phone || '+91 98765 43210',
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      hospitalName: hospital?.name || 'Clinic',
      hospitalAddress: hospital?.address || 'City Centre',
      date,
      time,
      consultationMode: consultationMode || 'in-person',
      notes: notes || '',
      fee: doctor.consultationFee,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    appointmentsStore.set(appointmentId, newAppointment);

    // Trigger SMS notification (non-blocking)
    sendAppointmentConfirmation(newAppointment).catch((err) =>
      console.warn('SMS trigger failed:', err)
    );

    return res.status(201).json({
      success: true,
      message: 'Appointment booked successfully.',
      data: newAppointment,
    });
  } catch (error) {
    console.error('Error creating appointment:', error);
    return res.status(500).json({ success: false, message: 'Server error booking appointment.' });
  }
}

export async function getAppointments(req, res) {
  try {
    const { status } = req.query;
    let list = Array.from(appointmentsStore.values());

    if (req.user.role === 'patient') {
      list = list.filter((a) => a.patientId === req.user.uid || a.patientId === 'patient-demo');
    } else if (req.user.role === 'doctor') {
      const docId = req.user.doctorId || req.user.uid;
      list = list.filter((a) => a.doctorId === docId);
    }

    if (status) {
      list = list.filter((a) => a.status === status);
    }

    list.sort((a, b) => new Date(b.date) - new Date(a.date));

    return res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error fetching appointments.' });
  }
}

export async function getAppointmentById(req, res) {
  try {
    const apt = appointmentsStore.get(req.params.id);
    if (!apt) {
      return res.status(404).json({ success: false, message: 'Appointment not found.' });
    }
    return res.json({ success: true, data: apt });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error fetching appointment.' });
  }
}

export async function updateAppointment(req, res) {
  try {
    const apt = appointmentsStore.get(req.params.id);
    if (!apt) {
      return res.status(404).json({ success: false, message: 'Appointment not found.' });
    }

    const { status, notes } = req.body;
    if (status) apt.status = status;
    if (notes !== undefined) apt.notes = notes;

    return res.json({ success: true, message: 'Appointment updated.', data: apt });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error updating appointment.' });
  }
}

export async function cancelAppointment(req, res) {
  try {
    const apt = appointmentsStore.get(req.params.id);
    if (!apt) {
      return res.status(404).json({ success: false, message: 'Appointment not found.' });
    }

    apt.status = 'cancelled';
    return res.json({ success: true, message: 'Appointment cancelled.', data: apt });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error cancelling appointment.' });
  }
}

