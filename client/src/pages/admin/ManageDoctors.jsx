import React, { useState } from 'react';
import { Search, CheckCircle, XCircle, ShieldCheck, Filter, UserCheck, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getDoctors, getHospitals, updateDoctorVerification } from '../../data/demoData';

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState(() => getDoctors());
  const hospitals = getHospitals();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = doctors.filter((doc) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      doc.name.toLowerCase().includes(q) ||
      doc.specialty.toLowerCase().includes(q) ||
      (doc.licenseNumber || '').toLowerCase().includes(q);
    if (statusFilter === 'verified') return matchesSearch && doc.verified;
    if (statusFilter === 'pending') return matchesSearch && !doc.verified;
    return matchesSearch;
  });

  const toggleVerification = (id) => {
    const target = doctors.find((d) => d.id === id);
    if (!target) return;
    const nextState = !target.verified;
    if (nextState && !target.licenseNumber?.trim()) {
      toast.error(`Cannot verify ${target.name}: Medical License Number is required.`);
      return;
    }
    const updated = updateDoctorVerification(id, nextState);
    setDoctors(updated);
    toast.success(
      nextState
        ? `${target.name} (License: ${target.licenseNumber}) verified!`
        : `${target.name} verification status revoked`
    );
  };

  return (
    <DashboardLayout role="admin">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Doctors</h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
            Audit doctor certifications, hospital attachments, and public verification badges.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="card p-4 bg-white border border-gray-100 flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, specialty, or license no..."
              className="input-field pl-10 py-2 text-xs sm:text-sm"
            />
          </div>

          <div className="flex gap-1.5 bg-gray-100 p-1 rounded-xl text-xs font-semibold w-full sm:w-auto">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                statusFilter === 'all' ? 'bg-white shadow text-primary-700' : 'text-gray-600'
              }`}
            >
              All ({doctors.length})
            </button>
            <button
              onClick={() => setStatusFilter('verified')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                statusFilter === 'verified' ? 'bg-white shadow text-primary-700' : 'text-gray-600'
              }`}
            >
              Verified ({doctors.filter((d) => d.verified).length})
            </button>
            <button
              onClick={() => setStatusFilter('pending')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                statusFilter === 'pending' ? 'bg-white shadow text-primary-700' : 'text-gray-600'
              }`}
            >
              Pending ({doctors.filter((d) => !d.verified).length})
            </button>
          </div>
        </div>

        {/* Doctors Table */}
        <div className="card overflow-x-auto bg-white border border-gray-100 shadow-sm">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-gray-500 uppercase text-[11px] font-bold tracking-wider">
                <th className="p-4">Doctor Name</th>
                <th className="p-4">License Number</th>
                <th className="p-4">Specialty & Degrees</th>
                <th className="p-4">Hospital Affiliation</th>
                <th className="p-4">Experience</th>
                <th className="p-4">Fee</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((doc) => {
                const hospital = hospitals.find((h) => h.id === doc.hospitalId);
                return (
                  <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-900">{doc.name}</td>
                    <td className="p-4">
                      {doc.licenseNumber ? (
                        <span className="font-mono text-xs bg-blue-50 text-blue-800 border border-blue-200 px-2.5 py-1 rounded-lg font-semibold">
                          {doc.licenseNumber}
                        </span>
                      ) : (
                        <span className="text-xs text-red-500 font-medium">Not Provided</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="font-semibold text-primary-700 capitalize">{doc.specialty}</div>
                      <div className="text-[11px] text-gray-400">{doc.qualifications}</div>
                    </td>
                    <td className="p-4 text-gray-700">{hospital?.name || 'Clinic'}</td>
                    <td className="p-4">{doc.experience} Years</td>
                    <td className="p-4 font-bold text-gray-900">₹{doc.consultationFee}</td>
                    <td className="p-4">
                      {doc.verified ? (
                        <span className="badge badge-green text-[11px] inline-flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> Verified
                        </span>
                      ) : (
                        <span className="badge badge-yellow text-[11px] inline-flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> Pending Review
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => toggleVerification(doc.id)}
                        className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${
                          doc.verified
                            ? 'text-amber-700 bg-amber-50 hover:bg-amber-100'
                            : 'btn-primary py-1.5'
                        }`}
                      >
                        {doc.verified ? 'Revoke Status' : 'Approve Doctor'}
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

