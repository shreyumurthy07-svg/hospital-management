import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  Phone,
  ShieldCheck,
  Maximize2,
  Minimize2,
  UserCheck,
  Volume2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { getInitials } from '../../utils/helpers';

const ICE_SERVERS = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function VideoCallModal({
  callState,
  socket,
  currentUser,
  onClose,
}) {
  const { roomId, peerName, peerSubtitle, mode = 'video', isIncomingAnswer = false } = callState;

  const [callStatus, setCallStatus] = useState(isIncomingAnswer ? 'connecting' : 'ringing');
  const [isVideoEnabled, setIsVideoEnabled] = useState(mode === 'video');
  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const [hasRemoteStream, setHasRemoteStream] = useState(false);
  const [mediaWarning, setMediaWarning] = useState('');
  const [duration, setDuration] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const peerConnRef = useRef(null);
  const callStatusRef = useRef(callStatus);
  callStatusRef.current = callStatus;

  const cleanupMedia = useCallback(() => {
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    }
    if (peerConnRef.current) {
      peerConnRef.current.close();
      peerConnRef.current = null;
    }
  }, []);

  const createPeerConnection = useCallback(() => {
    if (peerConnRef.current) return peerConnRef.current;
    const pc = new RTCPeerConnection(ICE_SERVERS);

    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => {
        pc.addTrack(track, localStreamRef.current);
      });
    }

    pc.ontrack = (event) => {
      if (event.streams && event.streams[0] && remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
        setHasRemoteStream(true);
        setCallStatus('connected');
      }
    };

    pc.onicecandidate = (event) => {
      if (event.candidate && socket) {
        socket.emit('webrtc-ice-candidate', {
          roomId,
          candidate: event.candidate,
        });
      }
    };

    peerConnRef.current = pc;
    return pc;
  }, [roomId, socket]);

  // Initialize local camera/mic and WebRTC signaling
  useEffect(() => {
    let active = true;
    let demoConnectTimer = null;

    async function initMediaAndSignaling() {
      if (navigator.mediaDevices?.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: mode === 'video',
            audio: true,
          });
          if (!active) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          localStreamRef.current = stream;
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        } catch {
          // Fallback to audio-only if video fails, or demo mode if no media device/permission
          if (mode === 'video') {
            try {
              const audioStream = await navigator.mediaDevices.getUserMedia({ video: false, audio: true });
              if (!active) {
                audioStream.getTracks().forEach((t) => t.stop());
                return;
              }
              localStreamRef.current = audioStream;
              setIsVideoEnabled(false);
              setMediaWarning('Camera unavailable — connected with microphone audio.');
            } catch {
              setIsVideoEnabled(false);
              setIsMicEnabled(false);
              setMediaWarning('Camera/microphone permission not granted. Running in preview call mode.');
            }
          } else {
            setIsMicEnabled(false);
            setMediaWarning('Microphone permission not granted. Running in preview call mode.');
          }
        }
      } else {
        setIsVideoEnabled(false);
        setMediaWarning('Browser media devices unavailable.');
      }

      if (socket) {
        socket.emit('join-call-room', {
          roomId,
          user: {
            id: currentUser?.id,
            name: currentUser?.name,
            role: currentUser?.role,
          },
        });
      }

      // If no second browser tab answers within 3s, transition smoothly to active local teleconsultation view
      demoConnectTimer = setTimeout(() => {
        if (active && callStatusRef.current !== 'connected') {
          setCallStatus('connected');
        }
      }, 3000);
    }

    initMediaAndSignaling();

    return () => {
      active = false;
      if (demoConnectTimer) clearTimeout(demoConnectTimer);
      cleanupMedia();
    };
  }, [mode, roomId, socket, currentUser, cleanupMedia]);

  // Socket.IO WebRTC signaling listeners
  useEffect(() => {
    if (!socket) return;

    const handleCallAccepted = async () => {
      setCallStatus('connected');
      const pc = createPeerConnection();
      try {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit('webrtc-offer', { roomId, offer });
      } catch {
        // ignore if offer fails in preview mode
      }
    };

    const handlePeerJoined = async () => {
      if (!isIncomingAnswer) {
        setCallStatus('connected');
        const pc = createPeerConnection();
        try {
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          socket.emit('webrtc-offer', { roomId, offer });
        } catch {
          // ignore
        }
      }
    };

    const handleOffer = async ({ offer }) => {
      const pc = createPeerConnection();
      try {
        await pc.setRemoteDescription(new RTCSessionDescription(offer));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socket.emit('webrtc-answer', { roomId, answer });
        setCallStatus('connected');
      } catch {
        // ignore
      }
    };

    const handleAnswer = async ({ answer }) => {
      if (!peerConnRef.current) return;
      try {
        await peerConnRef.current.setRemoteDescription(new RTCSessionDescription(answer));
        setCallStatus('connected');
      } catch {
        // ignore
      }
    };

    const handleIce = async ({ candidate }) => {
      if (!peerConnRef.current || !candidate) return;
      try {
        await peerConnRef.current.addIceCandidate(new RTCIceCandidate(candidate));
      } catch {
        // ignore
      }
    };

    const handleCallRejected = () => {
      toast.error(`${peerName} declined the call.`);
      cleanupMedia();
      onClose();
    };

    const handleCallEnded = () => {
      toast('Call ended.');
      cleanupMedia();
      onClose();
    };

    socket.on('call-accepted', handleCallAccepted);
    socket.on('peer-joined', handlePeerJoined);
    socket.on('webrtc-offer', handleOffer);
    socket.on('webrtc-answer', handleAnswer);
    socket.on('webrtc-ice-candidate', handleIce);
    socket.on('call-rejected', handleCallRejected);
    socket.on('call-ended', handleCallEnded);

    return () => {
      socket.off('call-accepted', handleCallAccepted);
      socket.off('peer-joined', handlePeerJoined);
      socket.off('webrtc-offer', handleOffer);
      socket.off('webrtc-answer', handleAnswer);
      socket.off('webrtc-ice-candidate', handleIce);
      socket.off('call-rejected', handleCallRejected);
      socket.off('call-ended', handleCallEnded);
    };
  }, [socket, roomId, peerName, isIncomingAnswer, createPeerConnection, cleanupMedia, onClose]);

  // Call duration timer
  useEffect(() => {
    if (callStatus !== 'connected') return;
    const timer = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(timer);
  }, [callStatus]);

  const toggleMic = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getAudioTracks().forEach((track) => {
        track.enabled = !isMicEnabled;
      });
    }
    setIsMicEnabled((prev) => !prev);
  };

  const toggleVideo = async () => {
    if (!isVideoEnabled) {
      if (localStreamRef.current && localStreamRef.current.getVideoTracks().length > 0) {
        localStreamRef.current.getVideoTracks().forEach((track) => {
          track.enabled = true;
        });
        setIsVideoEnabled(true);
      } else if (navigator.mediaDevices?.getUserMedia) {
        try {
          const camStream = await navigator.mediaDevices.getUserMedia({ video: true });
          const videoTrack = camStream.getVideoTracks()[0];
          if (videoTrack) {
            if (!localStreamRef.current) {
              localStreamRef.current = new MediaStream([videoTrack]);
            } else {
              localStreamRef.current.addTrack(videoTrack);
            }
            if (localVideoRef.current) {
              localVideoRef.current.srcObject = localStreamRef.current;
            }
            if (peerConnRef.current) {
              peerConnRef.current.addTrack(videoTrack, localStreamRef.current);
            }
            setIsVideoEnabled(true);
            setMediaWarning('');
          }
        } catch {
          toast.error('Unable to access camera');
        }
      }
    } else {
      if (localStreamRef.current) {
        localStreamRef.current.getVideoTracks().forEach((track) => {
          track.enabled = false;
        });
      }
      setIsVideoEnabled(false);
    }
  };

  const handleEndCall = () => {
    if (socket) {
      socket.emit('end-call', {
        roomId,
        user: { id: currentUser?.id, name: currentUser?.name },
      });
    }
    cleanupMedia();
    if (duration > 0) {
      toast.success(`Teleconsultation ended (${formatDuration(duration)})`);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className={`relative bg-slate-900 text-white rounded-3xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col justify-between transition-all ${
          isExpanded ? 'w-full h-full max-w-6xl' : 'w-full max-w-3xl h-[540px] sm:h-[600px]'
        }`}
      >
        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between px-5 py-4 bg-gradient-to-b from-black/70 to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center font-bold text-emerald-300 text-sm">
              {getInitials(peerName)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base sm:text-lg leading-tight">{peerName}</h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold">
                  <ShieldCheck className="w-3 h-3" /> Encrypted
                </span>
              </div>
              <p className="text-xs text-slate-300 capitalize">
                {peerSubtitle || 'Teleconsultation'} •{' '}
                {callStatus === 'connected' ? (
                  <span className="text-emerald-400 font-semibold">
                    Connected ({formatDuration(duration)})
                  </span>
                ) : (
                  <span className="text-amber-300 animate-pulse">
                    {isIncomingAnswer ? 'Connecting...' : 'Calling...'}
                  </span>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-slate-200"
            title={isExpanded ? 'Minimize' : 'Maximize'}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Main Remote Video / Avatar Area */}
        <div className="relative flex-1 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 overflow-hidden">
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className={`w-full h-full object-cover ${hasRemoteStream ? 'block' : 'hidden'}`}
          />

          {!hasRemoteStream && (
            <div className="flex flex-col items-center justify-center text-center px-6">
              <div className="relative mb-5">
                {callStatus !== 'connected' && (
                  <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" />
                )}
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-primary-500 to-teal-600 flex items-center justify-center text-3xl sm:text-4xl font-bold shadow-2xl border-4 border-white/20">
                  {getInitials(peerName)}
                </div>
              </div>

              <h4 className="text-xl font-bold text-white">{peerName}</h4>
              <p className="text-sm text-teal-200 mt-1 flex items-center gap-1.5">
                {callStatus === 'connected' ? (
                  <>
                    <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                    Teleconsultation Active • {mode === 'video' ? 'Video Call' : 'Voice Call'}
                  </>
                ) : (
                  <>
                    <Phone className="w-4 h-4 text-amber-300 animate-bounce" />
                    Ringing {peerName}...
                  </>
                )}
              </p>
              {mediaWarning && (
                <p className="mt-3 text-xs text-amber-200 bg-amber-500/15 border border-amber-400/30 px-3 py-1.5 rounded-lg max-w-md">
                  {mediaWarning}
                </p>
              )}
            </div>
          )}

          {/* Local Picture-in-Picture Camera */}
          <div className="absolute bottom-4 right-4 w-32 sm:w-44 h-24 sm:h-32 rounded-2xl bg-slate-800 border-2 border-white/20 shadow-xl overflow-hidden flex items-center justify-center">
            <video
              ref={localVideoRef}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover ${isVideoEnabled ? 'block' : 'hidden'}`}
            />
            {!isVideoEnabled && (
              <div className="flex flex-col items-center justify-center text-slate-400 text-xs gap-1">
                <UserCheck className="w-6 h-6 text-slate-400" />
                <span>You ({isMicEnabled ? 'Audio' : 'Muted'})</span>
              </div>
            )}
            <span className="absolute bottom-1.5 left-2 text-[10px] font-semibold bg-black/50 px-1.5 py-0.5 rounded">
              You
            </span>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="relative z-10 px-6 py-4 bg-slate-950/90 border-t border-slate-800 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={toggleMic}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              isMicEnabled
                ? 'bg-slate-800 hover:bg-slate-700 text-white'
                : 'bg-red-500/20 text-red-400 border border-red-500/40'
            }`}
            title={isMicEnabled ? 'Mute Microphone' : 'Unmute Microphone'}
          >
            {isMicEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={toggleVideo}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              isVideoEnabled
                ? 'bg-slate-800 hover:bg-slate-700 text-white'
                : 'bg-red-500/20 text-red-400 border border-red-500/40'
            }`}
            title={isVideoEnabled ? 'Turn Off Camera' : 'Turn On Camera'}
          >
            {isVideoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={handleEndCall}
            className="px-6 h-12 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold flex items-center gap-2 shadow-lg shadow-red-600/30 transition-all"
            title="End Call"
          >
            <PhoneOff className="w-5 h-5" />
            <span className="text-sm">End Call</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
