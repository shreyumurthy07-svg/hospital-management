import React, { useState } from 'react';
import { Tag, Plus, Edit2, Trash2, X, Stethoscope } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { getSpecialties, saveSpecialties, getDoctors } from '../../data/demoData';

export default function ManageSpecialties() {
  const [specialtiesList, setSpecialtiesList] = useState(() => getSpecialties());
  const doctors = getDoctors();
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('🩺');
  const [description, setDescription] = useState('');

  const handleAddSpecialty = (e) => {
    e.preventDefault();
    if (!name) return;

    const newSpecialty = {
      id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      icon,
      description: description || 'Specialized clinical care category',
    };

    setSpecialtiesList((prev) => {
      const next = [...prev, newSpecialty];
      saveSpecialties(next);
      return next;
    });
    toast.success(`Specialty "${name}" added successfully.`);
    setShowAddModal(false);
    setName('');
    setDescription('');
  };

  const handleDelete = (id, sName) => {
    setSpecialtiesList((prev) => {
      const next = prev.filter((s) => s.id !== id);
      saveSpecialties(next);
      return next;
    });
    toast.success(`Specialty ${sName} removed.`);
  };

  return (
    <DashboardLayout role="admin">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Medical Specialty Taxonomy</h1>
            <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
              Categories used by patients to discover expert healthcare practitioners.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary text-xs sm:text-sm py-2.5 px-4 flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" /> Add Medical Specialty
          </button>
        </div>

        {/* Grid of Specialties */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {specialtiesList.map((item) => {
            const count = doctors.filter((d) => d.specialty === item.id).length;
            return (
              <div
                key={item.id}
                className="card p-5 bg-white border border-gray-100 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-3xl p-2 rounded-2xl bg-gray-50 border border-gray-100">
                      {item.icon}
                    </span>
                    <span className="badge badge-blue text-[11px] font-semibold">
                      {count} Doctors
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mt-3">{item.name}</h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-4 mt-3 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400">
                  <span>Slug: {item.id}</span>
                  <button
                    onClick={() => handleDelete(item.id, item.name)}
                    className="text-red-500 hover:text-red-700 p-1"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg">New Specialty</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddSpecialty} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Specialty Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Pulmonologist"
                    className="input-field text-xs sm:text-sm py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Icon / Emoji</label>
                  <input
                    type="text"
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    placeholder="e.g. 🫁"
                    className="input-field text-xs sm:text-sm py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Brief description of symptoms treated..."
                    className="input-field text-xs sm:text-sm resize-none"
                  />
                </div>

                <div className="pt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="btn-secondary flex-1 text-xs py-2"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary flex-1 text-xs py-2">
                    Create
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

