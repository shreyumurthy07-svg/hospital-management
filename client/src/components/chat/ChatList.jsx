import React from 'react';
import { Search, User } from 'lucide-react';
import { getInitials, timeAgo } from '../../utils/helpers';

export default function ChatList({
  conversations,
  selectedId,
  onSelect,
  searchTerm,
  onSearchChange,
  userRole,
}) {
  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-100">
      {/* Search Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search conversations..."
            className="input-field pl-10 py-2 text-xs"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
        {conversations.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-xs">
            No active conversations
          </div>
        ) : (
          conversations.map((c) => {
            const isSelected = c.id === selectedId;
            const displayName = userRole === 'patient' ? c.doctorName : (c.patientName || 'Patient');
            const subTitle = userRole === 'patient' ? c.specialty : 'Patient Query';

            return (
              <div
                key={c.id}
                onClick={() => onSelect(c.id)}
                className={`p-4 cursor-pointer flex items-center gap-3 transition-colors ${
                  isSelected
                    ? 'bg-primary-50/70 border-l-4 border-primary-600'
                    : 'hover:bg-gray-50'
                }`}
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 font-bold text-xs flex items-center justify-center flex-shrink-0">
                  {getInitials(displayName)}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h4 className="font-semibold text-gray-900 text-xs sm:text-sm truncate">
                      {displayName}
                    </h4>
                    {c.lastMessageTime && (
                      <span className="text-[10px] text-gray-400 flex-shrink-0 ml-1">
                        {timeAgo(c.lastMessageTime)}
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-primary-700 font-medium truncate mb-0.5">
                    {subTitle}
                  </p>

                  <p className="text-xs text-gray-500 truncate">
                    {c.lastMessage || 'Start conversation...'}
                  </p>
                </div>

                {c.unread > 0 && (
                  <span className="w-5 h-5 rounded-full bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                    {c.unread}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

