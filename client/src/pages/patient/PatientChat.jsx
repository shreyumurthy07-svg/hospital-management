import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ChatWindow from '../../components/chat/ChatWindow';

export default function PatientChat() {
  return (
    <DashboardLayout role="patient">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Doctor Communication</h1>
          <p className="text-gray-500 text-xs sm:text-sm">
            Directly communicate with your specialist doctors regarding appointments and follow-up guidance.
          </p>
        </div>
        <ChatWindow userRole="patient" />
      </div>
    </DashboardLayout>
  );
}

