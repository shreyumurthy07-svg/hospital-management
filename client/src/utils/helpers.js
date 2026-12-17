import { format, formatDistanceToNow, isToday, isTomorrow, isPast } from 'date-fns';

/**
 * Format a date string for display
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr);
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  return format(date, 'EEE, MMM d, yyyy');
}

/**
 * Format a time string (24h → 12h)
 */
export function formatTime(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
}

/**
 * Relative time display
 */
export function timeAgo(dateStr) {
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
}

/**
 * Check if an appointment date/time is in the past
 */
export function isAppointmentPast(dateStr, timeStr) {
  const dt = new Date(`${dateStr}T${timeStr}:00`);
  return isPast(dt);
}

/**
 * Generate a random appointment ID
 */
export function generateAppointmentId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'MC-';
  for (let i = 0; i < 8; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

/**
 * Get initials from a name
 */
export function getInitials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .filter(Boolean)
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Validate email
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validate Indian mobile number
 */
export function isValidPhone(phone) {
  return /^(\+91)?[6-9]\d{9}$/.test(phone.replace(/\s|-/g, ''));
}

/**
 * Status color mapping
 */
export function getStatusColor(status) {
  const map = {
    confirmed: 'text-green-700 bg-green-100',
    pending: 'text-yellow-700 bg-yellow-100',
    completed: 'text-blue-700 bg-blue-100',
    cancelled: 'text-red-700 bg-red-100',
    rejected: 'text-red-700 bg-red-100',
  };
  return map[status] || 'text-gray-700 bg-gray-100';
}

/**
 * Truncate text
 */
export function truncate(str, max = 100) {
  if (!str || str.length <= max) return str;
  return str.slice(0, max) + '…';
}

/**
 * Debounce a function
 */
export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

