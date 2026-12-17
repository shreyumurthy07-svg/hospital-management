import React, { useState } from 'react';
import { Building2, Plus, MapPin, Phone, Star, Trash2, Edit2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getHospitals, addHospital, deleteHospital } from '../../data/demoData';

export default function ManageHospitals() {
  const [hospitals, setHospitals] = useState(() => getHospitals());
  const [showAddModal, setShowAddModal] = useState(false);

  const [formName, setFormName] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formType, setFormType] = useState('Multi-Specialty Hospital');
  const [formPincode, setFormPincode] = useState('');

  const handleAddHospital = (e) => {
    e.preventDefault();
    if (!formName || !formCity) {
      toast.error('Hospital name and city are required');
      return;
    }

    const newHosp = {
      id: `h-${Date.now()}`,
      name: formName,
      city: formCity,
      state: 'Karnataka',
      address: formAddress || 'Main Road',
      pincode: formPincode || '580001',
      phone: formPhone || '+91 836 200 0000',
      type: formType,
      rating: 4.2,
    };

    const updated = addHospital(newHosp);
    setHospitals(updated);
    toast.success(`${formName} registered successfully!`);
    setShowAddModal(false);
    setFormName('');
    setFormCity('');
    setFormAddress('');
    setFormPhone('');
    setFormPincode('');
  };

  const handleDelete = (id, name) => {
    setHospitals(deleteHospital(id));
    toast.success(`${name} removed.`);
  };

  return (
    <DashboardLayout role="admin">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hospital Facilities</h1>
            <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
              Affiliated medical centres, diagnostic clinics, and regional tier-2/3 hospitals.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary text-xs sm:text-sm py-2.5 px-4 flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" /> Add Partner Hospital
          </button>
        </div>

        {/* Hospital Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {hospitals.map((hosp) => (
            <div key={hosp.id} className="card p-6 bg-white border border-gray-100 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="badge bg-purple-50 text-purple-700 text-[10px] font-bold">
                      {hosp.type}
                    </span>
                    <h3 className="font-bold text-gray-900 text-lg mt-1">{hosp.name}</h3>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md font-bold text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {hosp.rating}
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                    <span>{hosp.address}, {hosp.city} ({hosp.pincode})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span>{hosp.phone}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-100 flex justify-between items-center text-xs">
                <span className="text-gray-400">ID: {hosp.id}</span>
                <button
                  onClick={() => handleDelete(hosp.id, hosp.name)}
                  className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                  title="Remove Hospital"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Hospital Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg">Add Partner Hospital</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddHospital} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Hospital Name</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Apollo Clinic Hubli"
                    className="input-field text-xs sm:text-sm py-2"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">City / Town</label>
                    <input
                      type="text"
                      required
                      value={formCity}
                      onChange={(e) => setFormCity(e.target.value)}
                      placeholder="e.g. Hubli"
                      className="input-field text-xs sm:text-sm py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">PIN Code</label>
                    <input
                      type="text"
                      value={formPincode}
                      onChange={(e) => setFormPincode(e.target.value)}
                      placeholder="e.g. 580020"
                      className="input-field text-xs sm:text-sm py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Address</label>
                  <input
                    type="text"
                    value={formAddress}
                    onChange={(e) => setFormAddress(e.target.value)}
                    placeholder="e.g. Station Road"
                    className="input-field text-xs sm:text-sm py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="+91 836 235 0000"
                    className="input-field text-xs sm:text-sm py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Facility Type</label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="input-field text-xs sm:text-sm py-2"
                  >
                    <option value="Multi-Specialty Hospital">Multi-Specialty Hospital</option>
                    <option value="Specialty Hospital">Specialty Hospital</option>
                    <option value="General Hospital">General Hospital</option>
                    <option value="Clinic">Clinic</option>
                    <option value="Nursing Home">Nursing Home</option>
                  </select>
                </div>

                <div className="pt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="btn-secondary flex-1 text-xs py-2"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary flex-1 text-xs py-2">
                    Save Hospital
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

