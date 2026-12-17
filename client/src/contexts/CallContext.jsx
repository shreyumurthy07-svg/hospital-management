import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { io } from 'socket.io-client';
import { Phone, Video, PhoneOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from './AuthContext';
import VideoCallModal from '../components/telecommunication/VideoCallModal';
import { getInitials } from '../utils/helpers';

const CallContext = createContext(null);

export function CallProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const socketRef = useRef(null);
  const [socketInstance, setSocketInstance] = useState(null);
  const [activeCall, setActiveCall] = useState(null);
  const [incomingCall, setIncomingCall] = useState(null);

  // Connect Socket.IO for authenticated user so patient & doctor can call across tabs
  useEffect(() => {
    if (!isAuthenticated || !user) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
        setSocketInstance(null);
      }
      return;
    }

    const socket = io({
      path: '/socket.io',
      transports: ['websocket', 'polling'],
    });
    socketRef.current = socket;
    setSocketInstance(socket);

    socket.on('connect', () => {
      socket.emit('register-user', {
        userId: user.id || user.uid,
        doctorId: user.doctorId,
        role: user.role,
        name: user.name,
      });
    });

    const handleIncoming = (payload) => {
      if (!payload || !payload.roomId) return;
      if (payload.caller?.id && payload.caller.id === (user.id || user.uid)) return;
      setIncomingCall((prev) => (prev?.roomId === payload.roomId ? prev : payload));
    };

    socket.on('incoming-call', handleIncoming);
    socket.on('incoming-call-broadcast', (payload) => {
      if (!payload || !payload.roomId) return;
      if (payload.caller?.id && payload.caller.id === (user.id || user.uid)) return;
      const matchesTarget =
        payload.targetId === user.id ||
        payload.targetId === user.uid ||
        (user.doctorId && payload.targetId === user.doctorId) ||
        (payload.targetName &&
          user.name &&
          payload.targetName.toLowerCase().trim() === user.name.toLowerCase().trim());

      if (matchesTarget) {
        setIncomingCall((prev) => (prev?.roomId === payload.roomId ? prev : payload));
      }
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
      setSocketInstance(null);
    };
  }, [isAuthenticated, user]);

  const startCall = useCallback(
    ({ peerId, peerName, peerSubtitle, mode = 'video', roomId = null }) => {
      const myId = user?.id || user?.uid || 'guest';
      const generatedRoom = roomId || `call-${[myId, peerId || peerName].sort().join('-')}`;

      const payload = {
        roomId: generatedRoom,
        targetId: peerId,
        targetName: peerName,
        mode,
        caller: {
          id: myId,
          name: user?.name || 'Patient',
          role: user?.role || 'patient',
        },
      };

      if (socketRef.current?.connected) {
        socketRef.current.emit('call-invite', payload);
      }

      setActiveCall({
        roomId: generatedRoom,
        peerId,
        peerName,
        peerSubtitle,
        mode,
        isIncomingAnswer: false,
      });
    },
    [user]
  );

  const acceptIncomingCall = (overrideMode = null) => {
    if (!incomingCall) return;
    const chosenMode = overrideMode || incomingCall.mode || 'video';
    if (socketRef.current?.connected) {
      socketRef.current.emit('call-accept', {
        roomId: incomingCall.roomId,
        user: { id: user?.id || user?.uid, name: user?.name, role: user?.role },
      });
    }
    setActiveCall({
      roomId: incomingCall.roomId,
      peerId: incomingCall.caller?.id,
      peerName: incomingCall.caller?.name || 'Caller',
      peerSubtitle: incomingCall.caller?.role === 'doctor' ? 'Doctor Consultation' : 'Patient Call',
      mode: chosenMode,
      isIncomingAnswer: true,
    });
    setIncomingCall(null);
  };

  const rejectIncomingCall = () => {
    if (incomingCall && socketRef.current?.connected) {
      socketRef.current.emit('call-reject', {
        roomId: incomingCall.roomId,
        user: { id: user?.id || user?.uid, name: user?.name },
      });
    }
    setIncomingCall(null);
  };

  return (
    <CallContext.Provider value={{ startCall, activeCall }}>
      {children}

      {/* Floating Incoming Call Notification */}
      <AnimatePresence>
        {incomingCall && !activeCall && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-[75] w-80 sm:w-96 bg-slate-900 text-white rounded-2xl shadow-2xl border border-emerald-500/40 p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping" />
                <div className="relative w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-base">
                  {getInitials(incomingCall.caller?.name || 'C')}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  Incoming {incomingCall.mode === 'audio' ? 'Voice' : 'Video'} Call
                </p>
                <h4 className="font-bold text-base truncate">
                  {incomingCall.caller?.name || 'Patient'}
                </h4>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => acceptIncomingCall('video')}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Video className="w-4 h-4" /> Video Answer
              </button>
              <button
                type="button"
                onClick={() => acceptIncomingCall('audio')}
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                title="Answer Audio Only"
              >
                <Phone className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={rejectIncomingCall}
                className="bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                title="Decline"
              >
                <PhoneOff className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Call Modal */}
      {activeCall && (
        <VideoCallModal
          callState={activeCall}
          socket={socketInstance}
          currentUser={user}
          onClose={() => setActiveCall(null)}
        />
      )}
    </CallContext.Provider>
  );
}

export function useCall() {
  const ctx = useContext(CallContext);
  if (!ctx) {
    return {
      startCall: () => {},
      activeCall: null,
    };
  }
  return ctx;
}
