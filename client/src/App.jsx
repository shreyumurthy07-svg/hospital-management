import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { CallProvider } from './contexts/CallContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { FullPageLoader } from './components/common/LoadingSpinner';
import ProtectedRoute from './components/auth/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

// ── Lazy-loaded Pages ──────────────────────────────────────────
const LandingPage = lazy(() => import('./pages/LandingPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));

// Patient Pages
const PatientDashboard = lazy(() => import('./pages/patient/PatientDashboard'));
const DoctorSearch = lazy(() => import('./pages/patient/DoctorSearch'));
const DoctorProfile = lazy(() => import('./pages/patient/DoctorProfile'));
const AppointmentBooking = lazy(() => import('./pages/patient/AppointmentBooking'));
const MyAppointments = lazy(() => import('./pages/patient/MyAppointments'));
const BookingConfirmation = lazy(() => import('./pages/patient/BookingConfirmation'));
const PatientChat = lazy(() => import('./pages/patient/PatientChat'));
const AIAssistant = lazy(() => import('./pages/patient/AIAssistant'));
const PatientProfile = lazy(() => import('./pages/patient/PatientProfile'));

// Doctor Pages
const DoctorDashboard = lazy(() => import('./pages/doctor/DoctorDashboard'));
const DoctorSchedule = lazy(() => import('./pages/doctor/DoctorSchedule'));
const DoctorAppointments = lazy(() => import('./pages/doctor/DoctorAppointments'));
const DoctorMessages = lazy(() => import('./pages/doctor/DoctorMessages'));
const ManageAvailability = lazy(() => import('./pages/doctor/ManageAvailability'));
const DoctorProfilePage = lazy(() => import('./pages/doctor/DoctorProfilePage'));

// Admin Pages
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ManageDoctors = lazy(() => import('./pages/admin/ManageDoctors'));
const ManagePatients = lazy(() => import('./pages/admin/ManagePatients'));
const ManageHospitals = lazy(() => import('./pages/admin/ManageHospitals'));
const ManageSpecialties = lazy(() => import('./pages/admin/ManageSpecialties'));
const ManageAppointments = lazy(() => import('./pages/admin/ManageAppointments'));

// ── 404 Page ───────────────────────────────────────────────────
function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="text-center">
        <p className="text-8xl font-bold text-primary-200 mb-4">404</p>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <a href="/" className="btn-primary inline-block">
          Back to Home
        </a>
      </div>
    </div>
  );
}

// ── Dashboard Wrappers ─────────────────────────────────────────
function PatientLayout({ children }) {
  return children;
}

function DoctorLayout({ children }) {
  return children;
}

function AdminLayout({ children }) {
  return children;
}

// ── Main App ───────────────────────────────────────────────────
export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CallProvider>
        <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            className: 'toast-custom',
            style: {
              borderRadius: '12px',
              padding: '12px 16px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#16a34a', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#dc2626', secondary: '#fff' },
            },
          }}
        />

        <Suspense fallback={<FullPageLoader />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth/:mode" element={<AuthPage />} />

            {/* Patient Routes */}
            <Route
              path="/patient"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLayout><PatientDashboard /></PatientLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/search"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLayout><DoctorSearch /></PatientLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/doctor/:id"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLayout><DoctorProfile /></PatientLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/book/:doctorId"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLayout><AppointmentBooking /></PatientLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/appointments"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLayout><MyAppointments /></PatientLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/booking-confirmation/:appointmentId"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLayout><BookingConfirmation /></PatientLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/messages"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLayout><PatientChat /></PatientLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/assistant"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLayout><AIAssistant /></PatientLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/profile"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLayout><PatientProfile /></PatientLayout>
                </ProtectedRoute>
              }
            />

            {/* Doctor Routes */}
            <Route
              path="/doctor"
              element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <DoctorLayout><DoctorDashboard /></DoctorLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/schedule"
              element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <DoctorLayout><DoctorSchedule /></DoctorLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/appointments"
              element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <DoctorLayout><DoctorAppointments /></DoctorLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/messages"
              element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <DoctorLayout><DoctorMessages /></DoctorLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/availability"
              element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <DoctorLayout><ManageAvailability /></DoctorLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/profile"
              element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <DoctorLayout><DoctorProfilePage /></DoctorLayout>
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout><AdminDashboard /></AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/doctors"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout><ManageDoctors /></AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/patients"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout><ManagePatients /></AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/hospitals"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout><ManageHospitals /></AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/specialties"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout><ManageSpecialties /></AdminLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/appointments"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout><ManageAppointments /></AdminLayout>
                </ProtectedRoute>
              }
            />

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      </CallProvider>
    </AuthProvider>
    </LanguageProvider>
  );
}
