import React from 'react';

const sizeMap = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-[3px]',
  lg: 'h-12 w-12 border-4',
};

const textSizeMap = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
};

export default function LoadingSpinner({ size = 'md', text }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3" role="status" aria-label="Loading">
      <div
        className={`animate-spin rounded-full border-primary-600 border-t-transparent ${sizeMap[size] || sizeMap.md}`}
      />
      {text && (
        <p className={`text-gray-500 font-medium ${textSizeMap[size] || textSizeMap.md}`}>
          {text}
        </p>
      )}
      <span className="sr-only">Loading</span>
    </div>
  );
}

export function FullPageLoader({ text = 'Loading...' }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="h-14 w-14 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg">🏥</span>
          </div>
        </div>
        <div className="text-center">
          <p className="text-gray-700 font-semibold">{text}</p>
          <p className="text-gray-400 text-sm mt-1">MediConnect</p>
        </div>
      </div>
    </div>
  );
}
