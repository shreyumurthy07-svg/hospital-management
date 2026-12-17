import React, { useState, useEffect } from 'react';
import { Stethoscope, CheckCircle, AlertCircle, Save, Building2, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { getHospitals, getSpecialties, resolveDoctorProfile } from '../../data/demoData';
import { getInitials } from '../../utils/helpers';

export default function DoctorProfilePage() {
  const { user, updateProfile } = useAuth();
  const hospitalsList = getHospitals();
  const specialtiesList = getSpecialties();
  const currentDoctor = resolveDoctorProfile(user);
  const hospital = hospitalsList.find((h) => h.id === currentDoctor.hospitalId);
  const specialtyObj = specialtiesList.find((s) => s.id === currentDoctor.specialty);

  const [name, setName] = useState(currentDoctor.name);
  const [qualifications, setQualifications] = useState(currentDoctor.qualifications);
  const [licenseNumber, setLicenseNumber] = useState(currentDoctor.licenseNumber || '');
  const [specialty, setSpecialty] = useState(currentDoctor.specialty);
  const [hospitalId, setHospitalId] = useState(currentDoctor.hospitalId);
  const [fee, setFee] = useState(currentDoctor.consultationFee);
  const [bio, setBio] = useState(currentDoctor.bio);
  const [experience, setExperience] = useState(currentDoctor.experience);

  useEffect(() => {
    const resolved = resolveDoctorProfile(user);
    setName(resolved.name);
    setQualifications(resolved.qualifications);
    setLicenseNumber(resolved.licenseNumber || '');
    setSpecialty(resolved.specialty);
    setHospitalId(resolved.hospitalId);
    setFee(resolved.consultationFee);
    setBio(resolved.bio);
    setExperience(resolved.experience);
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!currentDoctor.verified) {
      toast.error('Your account must be approved by Admin before updating your profile.');
      return;
    }
    try {
      await updateProfile({
        name: name.trim() || currentDoctor.name,
        qualifications: qualifications.trim() || currentDoctor.qualifications,
        licenseNumber: licenseNumber.trim().toUpperCase(),
        specialty,
        hospitalId,
        consultationFee: Number(fee) || 0,
        bio,
        experience: Number(experience) || 0,
      });
      toast.success('Doctor practice profile updated!');
    } catch (err) {
      toast.error(err.message || 'Failed to update profile.');
    }
  };

  return (
    <DashboardLayout role="doctor">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Doctor Profile & Practice Details</h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
            Configure your verified medical credentials, hospital affiliations, and consultation fees.
          </p>
        </div>

        <div className="card p-6 bg-white border border-gray-100 flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-primary-100 text-primary-700 font-bold text-2xl flex items-center justify-center flex-shrink-0">
            {getInitials(name)}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-gray-900">{name}</h2>
              {currentDoctor.verified ? (
                <span className="badge badge-green text-xs flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Verified
                </span>
              ) : (
                <span className="badge badge-yellow text-xs flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Pending Verification
                </span>
              )}
            </div>
            <p className="text-sm font-semibold text-primary-700 mt-0.5">
              {qualifications} • {specialtyObj?.name || specialty.toUpperCase()}
            </p>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" /> {hospital?.name || 'Hospital'}, {hospital?.city || ''}
              {licenseNumber && (
                <span className="ml-2 font-mono bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                  License: {licenseNumber}
                </span>
              )}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="card p-6 bg-white border border-gray-100 space-y-4 text-xs sm:text-sm">
          <h3 className="font-bold text-gray-900 text-base pb-2 border-b border-gray-100">
            Practice Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field text-xs sm:text-sm py-2.5"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Qualifications</label>
              <input
                type="text"
                value={qualifications}
                onChange={(e) => setQualifications(e.target.value)}
                className="input-field text-xs sm:text-sm py-2.5"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Specialty</label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="input-field text-xs sm:text-sm py-2.5"
              >
                {specialtiesList.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Affiliated Hospital</label>
              <select
                value={hospitalId}
                onChange={(e) => setHospitalId(e.target.value)}
                className="input-field text-xs sm:text-sm py-2.5"
              >
                {hospitalsList.map((h) => (
                  <option key={h.id} value={h.id}>{h.name} ({h.city})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Consultation Fee (₹ per visit)
              </label>
              <input
                type="number"
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                className="input-field text-xs sm:text-sm py-2.5"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Medical License Number</label>
              <input
                type="text"
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                placeholder="e.g. KMC-2024-12345"
                className="input-field text-xs sm:text-sm py-2.5 uppercase font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Years of Experience</label>
              <input
                type="number"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="input-field text-xs sm:text-sm py-2.5"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Clinical Bio & Overview</label>
            <textarea
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="input-field text-xs sm:text-sm resize-none"
            />
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="btn-primary text-xs sm:text-sm py-2.5 px-6 flex items-center gap-2">
              <Save className="w-4 h-4" /> Save Practice Details
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

