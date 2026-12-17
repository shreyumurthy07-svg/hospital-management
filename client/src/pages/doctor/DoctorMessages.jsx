import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ChatWindow from '../../components/chat/ChatWindow';

export default function DoctorMessages() {
  return (
    <DashboardLayout role="doctor">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patient Messages</h1>
          <p className="text-gray-500 text-xs sm:text-sm">
            Communicate with patients scheduled for upcoming consultations.
          </p>
        </div>
        <ChatWindow userRole="doctor" />
      </div>
    </DashboardLayout>
  );
}

