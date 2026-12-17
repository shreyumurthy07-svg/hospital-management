import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Shield, CheckCircle, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { getInitials } from '../../utils/helpers';

export default function PatientProfile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || 'Demo Patient');
  const [phone, setPhone] = useState(user?.phone || '+91 9876543210');
  const [city, setCity] = useState(user?.city || 'Dharwad');
  const [bloodGroup, setBloodGroup] = useState(user?.bloodGroup || 'O+');

  useEffect(() => {
    if (user) {
      setName(user.name || 'Demo Patient');
      setPhone(user.phone || '+91 9876543210');
      setCity(user.city || 'Dharwad');
      setBloodGroup(user.bloodGroup || 'O+');
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (updateProfile) {
        await updateProfile({
          name: name.trim() || 'Demo Patient',
          phone: phone.trim(),
          city: city.trim() || 'Dharwad',
          bloodGroup,
        });
      }
      toast.success('Profile updated across all dashboards!');
    } catch (err) {
      toast.error(err.message || 'Failed to update profile.');
    }
  };

  return (
    <DashboardLayout role="patient">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patient Profile</h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
            Manage your personal healthcare records and emergency contact details.
          </p>
        </div>

        <div className="card p-6 bg-white border border-gray-100 flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-primary-100 text-primary-700 font-bold text-2xl flex items-center justify-center flex-shrink-0">
            {getInitials(name)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{name}</h2>
            <p className="text-sm text-gray-500">{user?.email || 'patient@demo.com'}</p>
            <span className="badge badge-green text-xs mt-2">Active Patient Member</span>
          </div>
        </div>

        <form onSubmit={handleSave} className="card p-6 bg-white border border-gray-100 space-y-4 text-xs sm:text-sm">
          <h3 className="font-bold text-gray-900 text-base pb-2 border-b border-gray-100">
            Personal Information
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
              <label className="block font-semibold text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || 'patient@demo.com'}
                className="input-field text-xs sm:text-sm py-2.5 bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Mobile Phone (for SMS)</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-field text-xs sm:text-sm py-2.5"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Current City / Town</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="input-field text-xs sm:text-sm py-2.5"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Blood Group (Optional)</label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="input-field text-xs sm:text-sm py-2.5"
              >
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="btn-primary text-xs sm:text-sm py-2.5 px-6 flex items-center gap-2">
              <Save className="w-4 h-4" /> Save Profile
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

