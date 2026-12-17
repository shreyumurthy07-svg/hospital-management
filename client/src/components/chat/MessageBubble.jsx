import React from 'react';
import { motion } from 'framer-motion';
import { formatTime } from '../../utils/helpers';

export default function MessageBubble({ message, isOwn }) {
  const timeFormatted = message.timestamp
    ? new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'} mb-3`}
    >
      <div
        className={`max-w-[75%] sm:max-w-[65%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
          isOwn
            ? 'bg-primary-600 text-white rounded-br-none'
            : 'bg-gray-100 text-gray-900 rounded-bl-none border border-gray-200'
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{message.text}</p>
      </div>
      <span className="text-[10px] text-gray-400 mt-1 px-1">
        {timeFormatted}
      </span>
    </motion.div>
  );
}

