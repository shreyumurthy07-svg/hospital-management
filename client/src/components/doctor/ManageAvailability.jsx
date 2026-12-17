import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Save,
  Plus,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Calendar,
  Video,
  MapPin,
  IndianRupee,
  Users,
  Eye,
} from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { resolveDoctorProfile } from '../../data/demoData';
import { formatTime } from '../../utils/helpers';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const DEFAULT_SLOTS = {
  morning: { start: '09:00', end: '12:00', enabled: true },
  afternoon: { start: '14:00', end: '17:00', enabled: true },
  evening: { start: '18:00', end: '20:00', enabled: false },
};

const SLOT_DURATIONS = [15, 20, 30, 45, 60];

function generateSlots(start, end, duration) {
  const slots = [];
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  let current = sh * 60 + sm;
  const endMin = eh * 60 + em;
  while (current + duration <= endMin) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    current += duration;
  }
  return slots;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 },
};

export default function ManageAvailability() {
  const { user } = useAuth();
  const currentDoctor = resolveDoctorProfile(user);

  const [workingDays, setWorkingDays] = useState(
    DAYS.reduce((acc, day) => {
      acc[day] = day !== 'Sunday';
      return acc;
    }, {})
  );

  const [timeRanges, setTimeRanges] = useState(
    DAYS.reduce((acc, day) => {
      acc[day] = {
        morning: { ...DEFAULT_SLOTS.morning },
        afternoon: { ...DEFAULT_SLOTS.afternoon },
        evening: { ...DEFAULT_SLOTS.evening },
      };
      return acc;
    }, {})
  );

  const [slotDuration, setSlotDuration] = useState(30);
  const [breakStart, setBreakStart] = useState('13:00');
  const [breakEnd, setBreakEnd] = useState('14:00');
  const [maxPatients, setMaxPatients] = useState(20);
  const [consultationModes, setConsultationModes] = useState({
    'in-person': true,
    'online': currentDoctor.consultationModes?.includes('online') || false,
  });
  const [consultationFee, setConsultationFee] = useState(currentDoctor.consultationFee || 500);
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);

  const toggleDay = (day) => {
    setWorkingDays(prev => ({ ...prev, [day]: !prev[day] }));
  };

  const toggleSession = (day, session) => {
    setTimeRanges(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [session]: { ...prev[day][session], enabled: !prev[day][session].enabled },
      },
    }));
  };

  const updateTimeRange = (day, session, field, value) => {
    setTimeRanges(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [session]: { ...prev[day][session], [field]: value },
      },
    }));
  };

  const toggleMode = (mode) => {
    setConsultationModes(prev => ({ ...prev, [mode]: !prev[mode] }));
  };

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    toast.success('Availability updated successfully!');
  };

  // Generate preview slots
  const previewSlots = {};
  DAYS.forEach(day => {
    if (!workingDays[day]) return;
    const daySlots = [];
    const ranges = timeRanges[day];
    ['morning', 'afternoon', 'evening'].forEach(session => {
      if (!ranges[session].enabled) return;
      const slots = generateSlots(ranges[session].start, ranges[session].end, slotDuration);
      daySlots.push(...slots);
    });
    if (daySlots.length > 0) {
      previewSlots[day] = daySlots;
    }
  });

  return (
    <DashboardLayout role="doctor">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6 max-w-4xl"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Clock className="w-7 h-7 text-primary-600" />
            Manage Availability
          </h1>
          <p className="text-gray-500 mt-1">Set your working hours and consultation preferences</p>
        </motion.div>

        {/* Working Days */}
        <motion.div variants={itemVariants} className="dashboard-card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary-600" />
            Working Days
          </h2>
          <div className="flex flex-wrap gap-3">
            {DAYS.map(day => (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                  workingDays[day]
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Time Ranges per Day */}
        <motion.div variants={itemVariants} className="dashboard-card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary-600" />
            Time Ranges
          </h2>
          <div className="space-y-4">
            {DAYS.map(day => {
              if (!workingDays[day]) return null;
              return (
                <motion.div
                  key={day}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border border-gray-100 rounded-xl p-4"
                >
                  <h3 className="font-medium text-gray-800 mb-3">{day}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {['morning', 'afternoon', 'evening'].map(session => {
                      const range = timeRanges[day][session];
                      return (
                        <div key={session} className={`rounded-lg p-3 ${range.enabled ? 'bg-primary-50 border border-primary-200' : 'bg-gray-50 border border-gray-200'}`}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium capitalize text-gray-700">{session}</span>
                            <button onClick={() => toggleSession(day, session)} className="text-gray-400 hover:text-primary-600">
                              {range.enabled ? (
                                <ToggleRight className="w-6 h-6 text-primary-600" />
                              ) : (
                                <ToggleLeft className="w-6 h-6" />
                              )}
                            </button>
                          </div>
                          {range.enabled && (
                            <div className="flex items-center gap-2 text-sm">
                              <input
                                type="time"
                                value={range.start}
                                onChange={e => updateTimeRange(day, session, 'start', e.target.value)}
                                className="input-field py-1.5 px-2 text-xs"
                              />
                              <span className="text-gray-400">to</span>
                              <input
                                type="time"
                                value={range.end}
                                onChange={e => updateTimeRange(day, session, 'end', e.target.value)}
                                className="input-field py-1.5 px-2 text-xs"
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Settings Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Slot Duration & Break */}
          <motion.div variants={itemVariants} className="dashboard-card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Slot Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Slot Duration</label>
                <div className="flex flex-wrap gap-2">
                  {SLOT_DURATIONS.map(d => (
                    <button
                      key={d}
                      onClick={() => setSlotDuration(d)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        slotDuration === d
                          ? 'bg-primary-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {d} min
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Break Time</label>
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    value={breakStart}
                    onChange={e => setBreakStart(e.target.value)}
                    className="input-field"
                  />
                  <span className="text-gray-400">to</span>
                  <input
                    type="time"
                    value={breakEnd}
                    onChange={e => setBreakEnd(e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="w-4 h-4 inline mr-1" />
                  Max Patients Per Day
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={maxPatients}
                  onChange={e => setMaxPatients(Number(e.target.value))}
                  className="input-field w-32"
                />
              </div>
            </div>
          </motion.div>

          {/* Consultation Settings */}
          <motion.div variants={itemVariants} className="dashboard-card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Consultation Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Consultation Modes</label>
                <div className="space-y-2">
                  <button
                    onClick={() => toggleMode('in-person')}
                    className={`flex items-center gap-3 w-full p-3 rounded-xl border transition-all ${
                      consultationModes['in-person']
                        ? 'border-primary-300 bg-primary-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <MapPin className={`w-5 h-5 ${consultationModes['in-person'] ? 'text-primary-600' : 'text-gray-400'}`} />
                    <span className={`font-medium text-sm ${consultationModes['in-person'] ? 'text-primary-700' : 'text-gray-400'}`}>
                      In-Person
                    </span>
                    {consultationModes['in-person'] ? (
                      <ToggleRight className="w-6 h-6 text-primary-600 ml-auto" />
                    ) : (
                      <ToggleLeft className="w-6 h-6 text-gray-400 ml-auto" />
                    )}
                  </button>
                  <button
                    onClick={() => toggleMode('online')}
                    className={`flex items-center gap-3 w-full p-3 rounded-xl border transition-all ${
                      consultationModes['online']
                        ? 'border-primary-300 bg-primary-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <Video className={`w-5 h-5 ${consultationModes['online'] ? 'text-primary-600' : 'text-gray-400'}`} />
                    <span className={`font-medium text-sm ${consultationModes['online'] ? 'text-primary-700' : 'text-gray-400'}`}>
                      Online
                    </span>
                    {consultationModes['online'] ? (
                      <ToggleRight className="w-6 h-6 text-primary-600 ml-auto" />
                    ) : (
                      <ToggleLeft className="w-6 h-6 text-gray-400 ml-auto" />
                    )}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <IndianRupee className="w-4 h-4 inline mr-1" />
                  Consultation Fee (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={consultationFee}
                  onChange={e => setConsultationFee(Number(e.target.value))}
                  className="input-field w-40"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Preview & Save */}
        <motion.div variants={itemVariants} className="dashboard-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary-600" />
              Slot Preview
            </h2>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              {showPreview ? 'Hide Preview' : 'Show Preview'}
            </button>
          </div>

          {showPreview && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-3"
            >
              {Object.keys(previewSlots).length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4">No slots configured</p>
              ) : (
                Object.entries(previewSlots).map(([day, slots]) => (
                  <div key={day} className="border border-gray-100 rounded-xl p-3">
                    <p className="font-medium text-gray-800 mb-2">{day}</p>
                    <div className="flex flex-wrap gap-2">
                      {slots.map(time => (
                        <span key={time} className="px-2.5 py-1 bg-primary-50 text-primary-700 text-xs rounded-lg font-medium">
                          {formatTime(time)}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">{slots.length} slots</p>
                  </div>
                ))
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Save Button */}
        <motion.div variants={itemVariants} className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary flex items-center gap-2"
          >
            {saving ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Availability
              </>
            )}
          </button>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
