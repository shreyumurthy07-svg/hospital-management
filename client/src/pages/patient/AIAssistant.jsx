import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import VoiceAssistant from '../../components/ai-assistant/VoiceAssistant';

export default function AIAssistant() {
  return (
    <DashboardLayout role="patient">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Healthcare Voice Assistant</h1>
          <p className="text-gray-500 text-xs sm:text-sm">
            Speak or type to discover doctors, explore hospital care in tier-2/3 cities, and get booking navigation.
          </p>
        </div>

        <VoiceAssistant isFloating={false} />
      </div>
    </DashboardLayout>
  );
}

