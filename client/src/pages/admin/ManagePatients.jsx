import React, { useState } from 'react';
import { Search, Users, UserX, UserCheck, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getPatients, updatePatientStatus, getAppointments } from '../../data/demoData';

export default function ManagePatients() {
  const [patients, setPatients] = useState(() => getPatients());
  const appointments = getAppointments();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.city || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleStatus = (id) => {
    const target = patients.find((p) => p.id === id);
    if (!target) return;
    const next = target.status === 'active' ? 'suspended' : 'active';
    const updated = updatePatientStatus(id, next);
    setPatients(updated);
    toast.success(`Patient account ${target.name} is now ${next}.`);
  };

  return (
    <DashboardLayout role="admin">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Patients</h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
            Overview of registered community members accessing specialist healthcare services.
          </p>
        </div>

        <div className="card p-4 bg-white border border-gray-100 flex justify-between items-center">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by patient name, email, or city..."
              className="input-field pl-10 py-2 text-xs sm:text-sm"
            />
          </div>
          <span className="text-xs font-semibold text-gray-500">
            Total Patients: {patients.length}
          </span>
        </div>

        <div className="card overflow-x-auto bg-white border border-gray-100">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-gray-500 uppercase text-[11px] font-bold tracking-wider">
                <th className="p-4">Patient Name</th>
                <th className="p-4">Contact Info</th>
                <th className="p-4">City</th>
                <th className="p-4">Registered Date</th>
                <th className="p-4">Bookings</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((p) => {
                const liveCount = appointments.filter(
                  (a) =>
                    a.patientId === p.id ||
                    (p.email && a.patientEmail?.toLowerCase() === p.email.toLowerCase())
                ).length;
                const displayCount = Math.max(p.appointmentsCount || 0, liveCount);
                return (
                <tr key={p.id} className="hover:bg-gray-50/50">
                  <td className="p-4">
                    <div className="font-bold text-gray-900">{p.name}</div>
                    {p.bloodGroup && (
                      <span className="text-[11px] font-semibold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                        Blood: {p.bloodGroup}
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="text-gray-800">{p.email}</div>
                    <div className="text-gray-400 text-[11px]">{p.phone}</div>
                  </td>
                  <td className="p-4 text-gray-600 font-medium">{p.city}</td>
                  <td className="p-4 text-gray-500">{p.registered}</td>
                  <td className="p-4 font-bold text-primary-700">{displayCount}</td>
                  <td className="p-4">
                    <span
                      className={`badge text-[11px] ${
                        p.status === 'active' ? 'badge-green' : 'badge-red'
                      }`}
                    >
                      {p.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => toggleStatus(p.id)}
                      className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${
                        p.status === 'active'
                          ? 'text-red-600 bg-red-50 hover:bg-red-100'
                          : 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                      }`}
                    >
                      {p.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

