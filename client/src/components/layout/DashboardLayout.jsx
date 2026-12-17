import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Search,
  Calendar,
  MessageSquare,
  Bot,
  UserCircle,
  Stethoscope,
  Clock,
  CalendarCheck,
  Settings,
  ShieldCheck,
  Users,
  Building2,
  Tag,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  Languages,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { getInitials } from '../../utils/helpers';
import NotificationBell from '../common/NotificationBell';
import toast from 'react-hot-toast';

const navConfigs = {
  patient: [
    { labelKey: 'menu.dashboard', path: '/patient', icon: LayoutDashboard, end: true },
    { labelKey: 'menu.findDoctors', path: '/patient/search', icon: Search },
    { labelKey: 'menu.myAppointments', path: '/patient/appointments', icon: Calendar },
    { labelKey: 'menu.messages', path: '/patient/messages', icon: MessageSquare },
    { labelKey: 'menu.profile', path: '/patient/profile', icon: UserCircle },
  ],
  doctor: [
    { labelKey: 'menu.dashboard', path: '/doctor', icon: LayoutDashboard, end: true },
    { labelKey: 'menu.mySchedule', path: '/doctor/schedule', icon: Clock },
    { labelKey: 'menu.appointments', path: '/doctor/appointments', icon: CalendarCheck },
    { labelKey: 'menu.messages', path: '/doctor/messages', icon: MessageSquare },
    { labelKey: 'menu.availability', path: '/doctor/availability', icon: Settings },
    { labelKey: 'menu.profile', path: '/doctor/profile', icon: UserCircle },
  ],
  admin: [
    { labelKey: 'menu.dashboard', path: '/admin', icon: LayoutDashboard, end: true },
    { labelKey: 'menu.doctors', path: '/admin/doctors', icon: Stethoscope },
    { labelKey: 'menu.patients', path: '/admin/patients', icon: Users },
    { labelKey: 'menu.hospitals', path: '/admin/hospitals', icon: Building2 },
    { labelKey: 'menu.specialties', path: '/admin/specialties', icon: Tag },
    { labelKey: 'menu.appointments', path: '/admin/appointments', icon: Calendar },
  ],
};

const roleBadge = {
  patient: { labelKey: 'auth.patient', className: 'badge-green' },
  doctor: { labelKey: 'auth.doctor', className: 'badge-blue' },
  admin: { labelKey: 'auth.admin', className: 'badge-yellow' },
};

export default function DashboardLayout({ children, role }) {
  const { user, logout } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navItems = navConfigs[role] || navConfigs.patient;
  const badge = roleBadge[role] || roleBadge.patient;

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Determine current page title from nav items
  const currentNavItem = navItems.find((item) => {
    if (item.end) return location.pathname === item.path;
    return location.pathname.startsWith(item.path);
  });
  const pageTitle = currentNavItem ? t(currentNavItem.labelKey) : t('menu.dashboard');

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/', { replace: true });
    } catch {
      toast.error('Logout failed');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-gray-200
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
          ${sidebarCollapsed ? 'lg:w-20' : 'lg:w-64'}
          w-64
        `}
      >
        {/* Sidebar Header */}
        <div className={`flex items-center h-16 px-4 border-b border-gray-100 ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
          {!sidebarCollapsed && (
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-secondary-600 text-white text-sm">
                🏥
              </div>
              <span className="font-bold text-gray-900">MediConnect</span>
            </button>
          )}
          {sidebarCollapsed && (
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-secondary-600 text-white text-sm">
              🏥
            </div>
          )}

          {/* Mobile close button */}
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="p-1 text-gray-400 hover:text-gray-600 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Desktop collapse button */}
          {!sidebarCollapsed && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed(true)}
              className="hidden lg:flex p-1 text-gray-400 hover:text-gray-600"
              aria-label="Collapse sidebar"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Expand button (collapsed state) */}
        {sidebarCollapsed && (
          <button
            type="button"
            onClick={() => setSidebarCollapsed(false)}
            className="hidden lg:flex items-center justify-center py-3 text-gray-400 hover:text-gray-600 border-b border-gray-100"
            aria-label="Expand sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  } ${sidebarCollapsed ? 'justify-center' : ''}`
                }
                title={sidebarCollapsed ? t(item.labelKey) : undefined}
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`h-5 w-5 flex-shrink-0 ${isActive ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                    {!sidebarCollapsed && <span>{t(item.labelKey)}</span>}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User Info + Logout at bottom */}
        <div className="border-t border-gray-100 p-3 space-y-2">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-bold text-sm flex-shrink-0">
                {getInitials(user?.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900 truncate">{user?.name || 'User'}</p>
                <span className={`${badge.className} text-[10px] px-2 py-0.5`}>
                  {t(badge.labelKey)}
                </span>
              </div>
            </div>
          )}

          {sidebarCollapsed && (
            <div className="flex justify-center py-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-bold text-sm">
                {getInitials(user?.name)}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors ${sidebarCollapsed ? 'justify-center' : ''}`}
            title={sidebarCollapsed ? t('common.logout') : undefined}
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            {!sidebarCollapsed && <span>{t('common.logout')}</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <header className="flex items-center justify-between h-16 px-4 sm:px-6 bg-white border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-4">
            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl lg:hidden transition-colors"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Page Title */}
            <h1 className="text-lg sm:text-xl font-bold text-gray-900">{pageTitle}</h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search bar (desktop only) */}
            <div className="hidden md:flex items-center relative">
              <Search className="absolute left-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder={t('common.search')}
                className="w-56 lg:w-72 pl-9 pr-4 py-2 text-sm rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all"
              />
            </div>

            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs sm:text-sm font-semibold text-gray-700 transition-colors"
              title={language === 'en' ? 'Switch to Kannada' : 'Switch to English'}
            >
              <Languages className="w-4 h-4 text-primary-600" />
              <span>{language === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>

            {/* Notification Bell */}
            <NotificationBell />

            {/* User Avatar (desktop) */}
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-gray-200 ml-1">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-bold text-sm">
                {getInitials(user?.name)}
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-medium text-gray-900 leading-tight">{user?.name || 'User'}</p>
                <p className="text-[11px] text-gray-400">{user?.email || ''}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
