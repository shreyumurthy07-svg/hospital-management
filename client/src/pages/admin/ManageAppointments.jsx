import React, { useState } from 'react';
import { Search, Calendar, CheckCircle, Clock, XCircle, Filter, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getAppointments, updateAppointmentStatus } from '../../data/demoData';
import { formatDate, formatTime, getStatusColor } from '../../utils/helpers';

export default function ManageAppointments() {
  const [appointments, setAppointments] = useState(() => getAppointments());
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = appointments.filter((apt) => {
    const matchesSearch =
      apt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    if (statusFilter === 'all') return matchesSearch;
    return matchesSearch && apt.status === statusFilter;
  });

  const handleUpdateStatus = (id, newStatus) => {
    setAppointments(updateAppointmentStatus(id, newStatus));
    toast.success(`Appointment ${id} status updated to ${newStatus}.`);
  };

  return (
    <DashboardLayout role="admin">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Appointments & Consultations</h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
            Audit patient-doctor booking logs, confirmed slots, and cancellation records.
          </p>
        </div>

        {/* Filter bar */}
        <div className="card p-4 bg-white border border-gray-100 flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by ID, Doctor, Patient, Specialty..."
              className="input-field pl-10 py-2 text-xs sm:text-sm"
            />
          </div>

          <div className="flex gap-1.5 bg-gray-100 p-1 rounded-xl text-xs font-semibold w-full sm:w-auto overflow-x-auto">
            {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg capitalize whitespace-nowrap transition-all ${
                  statusFilter === st ? 'bg-white shadow text-primary-700' : 'text-gray-600'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="card overflow-x-auto bg-white border border-gray-100">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-gray-500 uppercase text-[11px] font-bold tracking-wider">
                <th className="p-4">Appt ID</th>
                <th className="p-4">Patient</th>
                <th className="p-4">Specialist Doctor</th>
                <th className="p-4">Hospital / Centre</th>
                <th className="p-4">Date & Time</th>
                <th className="p-4">Mode</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((apt) => (
                <tr key={apt.id} className="hover:bg-gray-50/50">
                  <td className="p-4 font-mono font-bold text-gray-900">{apt.id}</td>
                  <td className="p-4 font-semibold text-gray-900">{apt.patientName}</td>
                  <td className="p-4">
                    <div className="font-bold text-primary-800">{apt.doctorName}</div>
                    <div className="text-[11px] text-gray-400">{apt.specialty}</div>
                  </td>
                  <td className="p-4 text-gray-600">{apt.hospitalName}</td>
                  <td className="p-4">
                    <div>{formatDate(apt.date)}</div>
                    <div className="text-[11px] text-gray-400">{formatTime(apt.time)}</div>
                  </td>
                  <td className="p-4 capitalize">{apt.consultationMode}</td>
                  <td className="p-4">
                    <span className={`badge text-[10px] font-bold ${getStatusColor(apt.status)}`}>
                      {apt.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <select
                      value={apt.status}
                      onChange={(e) => handleUpdateStatus(apt.id, e.target.value)}
                      className="bg-gray-50 border border-gray-200 text-xs rounded-lg px-2 py-1 font-semibold focus:outline-none"
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

