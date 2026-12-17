import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
  Clock,
  User,
  Video,
  MapPin,
} from 'lucide-react';
import DashboardLayout from '../layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { getAppointments, matchesDoctorAppointment, resolveDoctorProfile } from '../../data/demoData';
import { formatDate, formatTime, getInitials, getStatusColor } from '../../utils/helpers';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const FULL_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function generateScheduleData(doctorId) {
  const appointments = [];
  const names = ['Rahul Mehta', 'Sita Verma', 'Anil Joshi', 'Priya Kulkarni', 'Deepak Singh', 'Neha Patil', 'Vikash Gupta', 'Anjali Rao'];
  const statuses = ['confirmed', 'pending', 'completed', 'cancelled'];
  const modes = ['in-person', 'online'];
  const times = ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00', '18:00', '18:30'];

  const today = new Date();
  for (let offset = -7; offset <= 21; offset++) {
    const date = new Date(today);
    date.setDate(today.getDate() + offset);
    if (date.getDay() === 0) continue; // Skip Sundays

    const numAppts = Math.floor(Math.random() * 4) + 1;
    const usedTimes = new Set();
    for (let i = 0; i < numAppts; i++) {
      let time;
      do { time = times[Math.floor(Math.random() * times.length)]; } while (usedTimes.has(time));
      usedTimes.add(time);

      const statusIndex = offset < 0 ? (Math.random() > 0.2 ? 2 : 3) : (Math.random() > 0.5 ? 0 : 1);
      appointments.push({
        id: `sch-${offset}-${i}`,
        patientName: names[Math.floor(Math.random() * names.length)],
        date: date.toISOString().split('T')[0],
        time,
        consultationMode: modes[Math.floor(Math.random() * modes.length)],
        status: statuses[statusIndex],
        doctorId,
      });
    }
  }
  return appointments.sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.time.localeCompare(b.time);
  });
}

const statusLegend = [
  { label: 'Confirmed', color: 'bg-green-500' },
  { label: 'Pending', color: 'bg-yellow-500' },
  { label: 'Completed', color: 'bg-blue-500' },
  { label: 'Cancelled', color: 'bg-red-500' },
];

const statusDotColor = {
  confirmed: 'bg-green-500',
  pending: 'bg-yellow-500',
  completed: 'bg-blue-500',
  cancelled: 'bg-red-500',
};

export default function DoctorSchedule() {
  const { user } = useAuth();
  const currentDoctor = resolveDoctorProfile(user);

  const [view, setView] = useState('week'); // 'week' | 'month'
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const scheduleData = useMemo(() => {
    const storedForDoc = getAppointments().filter((a) => matchesDoctorAppointment(a, currentDoctor));
    const demoData = generateScheduleData(currentDoctor.id);
    return [...storedForDoc, ...demoData].sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.time.localeCompare(b.time);
    });
  }, [currentDoctor.id, currentDoctor.name, currentDoctor.email]);

  // Navigation functions
  const navigate = (direction) => {
    const newDate = new Date(currentDate);
    if (view === 'week') {
      newDate.setDate(newDate.getDate() + (direction * 7));
    } else {
      newDate.setMonth(newDate.getMonth() + direction);
    }
    setCurrentDate(newDate);
  };

  const goToToday = () => setCurrentDate(new Date());

  // Get dates for the current view
  const getWeekDates = () => {
    const start = new Date(currentDate);
    start.setDate(start.getDate() - start.getDay());
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      dates.push(d);
    }
    return dates;
  };

  const getMonthDates = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - startDate.getDay());
    const dates = [];
    const current = new Date(startDate);
    while (current <= lastDay || dates.length % 7 !== 0) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
      if (dates.length > 42) break;
    }
    return dates;
  };

  const getAppointmentsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return scheduleData.filter(a => a.date === dateStr);
  };

  const todayStr = new Date().toISOString().split('T')[0];

  const headerLabel = view === 'week'
    ? (() => {
        const week = getWeekDates();
        const start = week[0];
        const end = week[6];
        const opts = { month: 'short', day: 'numeric' };
        return `${start.toLocaleDateString('en-US', opts)} — ${end.toLocaleDateString('en-US', { ...opts, year: 'numeric' })}`;
      })()
    : currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Calendar className="w-7 h-7 text-primary-600" />
              Schedule
            </h1>
            <p className="text-gray-500 mt-1">View and manage your appointments</p>
          </div>

          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setView('week')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  view === 'week' ? 'bg-white shadow text-primary-700' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setView('month')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  view === 'month' ? 'bg-white shadow text-primary-700' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Month
              </button>
            </div>

            <button
              onClick={goToToday}
              className="px-3 py-1.5 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              Today
            </button>

            <div className="flex items-center gap-1">
              <button
                onClick={() => navigate(-1)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm font-medium text-gray-700 min-w-[180px] text-center">
                {headerLabel}
              </span>
              <button
                onClick={() => navigate(1)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 flex-wrap">
          {statusLegend.map(s => (
            <div key={s.label} className="flex items-center gap-2 text-sm text-gray-600">
              <span className={`w-3 h-3 rounded-full ${s.color}`} />
              {s.label}
            </div>
          ))}
        </div>

        {/* Calendar View */}
        <motion.div
          key={`${view}-${currentDate.toISOString()}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="dashboard-card overflow-hidden"
        >
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-gray-200">
            {DAYS_OF_WEEK.map(day => (
              <div key={day} className="p-3 text-center text-sm font-semibold text-gray-500 border-r border-gray-100 last:border-r-0">
                {day}
              </div>
            ))}
          </div>

          {/* Date cells */}
          {view === 'week' ? (
            <div className="grid grid-cols-7 min-h-[400px]">
              {getWeekDates().map((date) => {
                const dateStr = date.toISOString().split('T')[0];
                const apts = getAppointmentsForDate(date);
                const isToday = dateStr === todayStr;

                return (
                  <div
                    key={dateStr}
                    className={`border-r border-gray-100 last:border-r-0 p-2 ${
                      isToday ? 'bg-primary-50/50' : ''
                    }`}
                  >
                    <div className={`text-sm font-medium mb-2 ${
                      isToday ? 'text-primary-600' : 'text-gray-700'
                    }`}>
                      <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${
                        isToday ? 'bg-primary-600 text-white' : ''
                      }`}>
                        {date.getDate()}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {apts.map(apt => (
                        <button
                          key={apt.id}
                          onClick={() => setSelectedAppointment(apt)}
                          className="w-full text-left p-1.5 rounded-lg bg-white border border-gray-100 hover:shadow-md transition-shadow text-xs"
                        >
                          <div className="flex items-center gap-1">
                            <span className={`w-2 h-2 rounded-full ${statusDotColor[apt.status]}`} />
                            <span className="font-medium text-gray-700">{formatTime(apt.time)}</span>
                          </div>
                          <p className="text-gray-600 truncate mt-0.5">{apt.patientName}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-7">
              {getMonthDates().map((date, idx) => {
                const dateStr = date.toISOString().split('T')[0];
                const apts = getAppointmentsForDate(date);
                const isToday = dateStr === todayStr;
                const isCurrentMonth = date.getMonth() === currentDate.getMonth();

                return (
                  <div
                    key={idx}
                    className={`border-r border-b border-gray-100 p-2 min-h-[100px] ${
                      isToday ? 'bg-primary-50/50' : ''
                    } ${!isCurrentMonth ? 'bg-gray-50/50' : ''}`}
                  >
                    <div className={`text-xs font-medium mb-1 ${
                      isToday ? 'text-primary-600' : isCurrentMonth ? 'text-gray-700' : 'text-gray-300'
                    }`}>
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
                        isToday ? 'bg-primary-600 text-white' : ''
                      }`}>
                        {date.getDate()}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      {apts.slice(0, 3).map(apt => (
                        <button
                          key={apt.id}
                          onClick={() => setSelectedAppointment(apt)}
                          className="w-full flex items-center gap-1 text-xs rounded px-1 py-0.5 hover:bg-gray-100 transition-colors"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusDotColor[apt.status]}`} />
                          <span className="truncate text-gray-600">{formatTime(apt.time)} {apt.patientName.split(' ')[0]}</span>
                        </button>
                      ))}
                      {apts.length > 3 && (
                        <p className="text-xs text-gray-400 px-1">+{apts.length - 3} more</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Appointment Details Modal */}
        <AnimatePresence>
          {selectedAppointment && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
              onClick={() => setSelectedAppointment(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Appointment Details</h3>
                  <button
                    onClick={() => setSelectedAppointment(null)}
                    className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold">
                      {getInitials(selectedAppointment.patientName)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{selectedAppointment.patientName}</p>
                      <span className={`badge text-xs ${getStatusColor(selectedAppointment.status)}`}>
                        {selectedAppointment.status.charAt(0).toUpperCase() + selectedAppointment.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4 text-primary-500" />
                      {formatDate(selectedAppointment.date)}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4 text-primary-500" />
                      {formatTime(selectedAppointment.time)}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 col-span-2">
                      {selectedAppointment.consultationMode === 'online' ? (
                        <Video className="w-4 h-4 text-primary-500" />
                      ) : (
                        <MapPin className="w-4 h-4 text-primary-500" />
                      )}
                      {selectedAppointment.consultationMode === 'online' ? 'Online Consultation' : 'In-Person Visit'}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedAppointment(null)}
                  className="mt-6 w-full btn-primary text-sm py-2.5"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
