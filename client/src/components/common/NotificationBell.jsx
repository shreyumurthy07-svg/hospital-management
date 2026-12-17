import React, { useState, useRef, useEffect } from 'react';
import { Bell, Check, Calendar, MessageSquare, Clock, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { timeAgo } from '../../utils/helpers';

const demoNotifications = [
  {
    id: 'n1',
    type: 'appointment',
    title: 'Appointment Confirmed',
    message: 'Your appointment with Dr. Ananya Sharma on Monday at 10:00 AM has been confirmed.',
    timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
    read: false,
    icon: Calendar,
  },
  {
    id: 'n2',
    type: 'reminder',
    title: 'Appointment Reminder',
    message: 'Reminder: You have an appointment tomorrow with Dr. Meena Iyer at 2:30 PM.',
    timestamp: new Date(Date.now() - 12 * 3600000).toISOString(),
    read: false,
    icon: Clock,
  },
  {
    id: 'n3',
    type: 'message',
    title: 'New Message',
    message: 'Dr. Ananya Sharma sent you a message: "Please bring your previous ECG reports."',
    timestamp: new Date(Date.now() - 24 * 3600000).toISOString(),
    read: true,
    icon: MessageSquare,
  },
];

export default function NotificationBell({ count: externalCount }) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(demoNotifications);
  const dropdownRef = useRef(null);

  const unreadCount = externalCount !== undefined
    ? externalCount
    : notifications.filter((n) => !n.read).length;

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const typeColors = {
    appointment: 'bg-green-100 text-green-600',
    reminder: 'bg-blue-100 text-blue-600',
    message: 'bg-purple-100 text-purple-600',
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </motion.span>
        )}
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 font-medium"
                >
                  <Check className="h-3.5 w-3.5" />
                  Mark all read
                </button>
              )}
            </div>

            {/* Notification List */}
            <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
              {notifications.length > 0 ? (
                notifications.map((notification) => {
                  const Icon = notification.icon;
                  return (
                    <div
                      key={notification.id}
                      className={`relative flex gap-3 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer ${
                        !notification.read ? 'bg-primary-50/30' : ''
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      {/* Icon */}
                      <div className={`flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full ${typeColors[notification.type] || 'bg-gray-100 text-gray-500'}`}>
                        <Icon className="h-4 w-4" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className={`text-sm ${!notification.read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>
                            {notification.title}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeNotification(notification.id);
                            }}
                            className="flex-shrink-0 p-1 text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                            aria-label="Remove notification"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-[11px] text-gray-400 mt-1">
                          {timeAgo(notification.timestamp)}
                        </p>
                      </div>

                      {/* Unread dot */}
                      {!notification.read && (
                        <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-primary-500" />
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="px-4 py-10 text-center">
                  <Bell className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                  <p className="text-sm text-gray-400 font-medium">No notifications</p>
                  <p className="text-xs text-gray-300 mt-1">You&apos;re all caught up!</p>
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="border-t border-gray-100 px-4 py-2.5">
                <button
                  type="button"
                  className="w-full text-center text-xs text-primary-600 hover:text-primary-700 font-semibold"
                >
                  View all notifications
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
