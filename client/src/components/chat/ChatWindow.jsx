import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, AlertTriangle, ShieldCheck, Phone, Video, ArrowLeft } from 'lucide-react';
import ChatList from './ChatList';
import MessageBubble from './MessageBubble';
import { demoConversations, demoMessages, getApprovedDoctors, getPatients } from '../../data/demoData';
import { useAuth } from '../../contexts/AuthContext';
import { useCall } from '../../contexts/CallContext';
import { getInitials } from '../../utils/helpers';

export default function ChatWindow({ userRole = 'patient' }) {
  const { user } = useAuth();
  const { startCall } = useCall();
  const [searchParams] = useSearchParams();
  const requestedDoctorId = searchParams.get('doctorId');

  const [conversations, setConversations] = useState(demoConversations);
  const [selectedId, setSelectedId] = useState(demoConversations[0]?.id || '');
  const [messagesMap, setMessagesMap] = useState(demoMessages);
  const [inputText, setInputText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileList, setShowMobileList] = useState(true);

  const messagesEndRef = useRef(null);

  // If redirected with doctorId from doctor profile page
  useEffect(() => {
    if (requestedDoctorId && userRole === 'patient') {
      const existing = conversations.find((c) => c.doctorId === requestedDoctorId);
      if (existing) {
        setSelectedId(existing.id);
        setShowMobileList(false);
      } else {
        const doc = getApprovedDoctors().find((d) => d.id === requestedDoctorId);
        if (doc) {
          const newConvId = `conv-${Date.now()}`;
          const newConv = {
            id: newConvId,
            doctorId: doc.id,
            doctorName: doc.name,
            specialty: doc.specialty,
            lastMessage: 'Started new conversation',
            lastMessageTime: new Date().toISOString(),
            unread: 0,
          };
          setConversations((prev) => [newConv, ...prev]);
          setMessagesMap((prev) => ({
            ...prev,
            [newConvId]: [
              {
                id: `m-init-${Date.now()}`,
                senderId: doc.id,
                text: `Hello ${user?.name || 'there'}! I am ${doc.name}. How can I assist you today?`,
                timestamp: new Date().toISOString(),
              },
            ],
          }));
          setSelectedId(newConvId);
          setShowMobileList(false);
        }
      }
    }
  }, [requestedDoctorId, userRole, user]);

  const patientsList = getPatients();
  const enrichedConversations = conversations.map((c) => {
    const matchedPatient = patientsList.find((p) => p.id === (c.patientId || 'patient-demo'));
    return matchedPatient ? { ...c, patientName: matchedPatient.name, patientId: matchedPatient.id } : c;
  });

  const activeConversation = enrichedConversations.find((c) => c.id === selectedId);
  const activeMessages = messagesMap[selectedId] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedId) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId: user?.uid || (userRole === 'patient' ? 'patient-demo' : 'd1'),
      text: inputText.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessagesMap((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] || []), newMsg],
    }));

    setConversations((prev) =>
      prev.map((c) =>
        c.id === selectedId
          ? {
              ...c,
              lastMessage: inputText.trim(),
              lastMessageTime: new Date().toISOString(),
            }
          : c
      )
    );

    setInputText('');

    // Simulated automated doctor/patient reply after a short delay for realistic test experience
    setTimeout(() => {
      const replyMsg = {
        id: `reply-${Date.now()}`,
        senderId: userRole === 'patient' ? activeConversation?.doctorId || 'd1' : 'patient-demo',
        text:
          userRole === 'patient'
            ? `Thank you for your message. I have noted this and will review prior to our scheduled consultation.`
            : `Thank you Doctor, I will follow your instructions carefully.`,
        timestamp: new Date().toISOString(),
      };
      setMessagesMap((prev) => ({
        ...prev,
        [selectedId]: [...(prev[selectedId] || []), replyMsg],
      }));
    }, 1500);
  };

  const filteredConversations = enrichedConversations.filter((c) => {
    const name = userRole === 'patient' ? c.doctorName : (c.patientName || 'Patient');
    return name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const currentDisplayName =
    userRole === 'patient' ? activeConversation?.doctorName : (activeConversation?.patientName || 'Patient');

  return (
    <div className="card h-[calc(100vh-160px)] min-h-[500px] flex overflow-hidden border border-gray-200 bg-white">
      {/* Sidebar Chat List */}
      <div
        className={`${
          showMobileList ? 'flex' : 'hidden'
        } md:flex flex-col w-full md:w-80 lg:w-96 flex-shrink-0 h-full border-r border-gray-100`}
      >
        <ChatList
          conversations={filteredConversations}
          selectedId={selectedId}
          onSelect={(id) => {
            setSelectedId(id);
            setShowMobileList(false);
          }}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          userRole={userRole}
        />
      </div>

      {/* Main Chat Thread Area */}
      <div
        className={`${
          !showMobileList ? 'flex' : 'hidden'
        } md:flex flex-col flex-1 h-full bg-gray-50/50`}
      >
        {activeConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 bg-white border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowMobileList(true)}
                  className="md:hidden p-1 text-gray-500 hover:text-gray-700"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>

                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 font-bold text-sm flex items-center justify-center">
                  {getInitials(currentDisplayName)}
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-sm leading-tight">
                    {currentDisplayName}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] text-gray-500 capitalize">
                      {userRole === 'patient' ? activeConversation.specialty : 'Patient'} • Available
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    startCall({
                      peerId:
                        userRole === 'patient'
                          ? activeConversation.doctorId
                          : activeConversation.patientId || 'patient-demo',
                      peerName: currentDisplayName,
                      peerSubtitle:
                        userRole === 'patient' ? activeConversation.specialty : 'Patient Consultation',
                      mode: 'audio',
                      roomId: `call-chat-${activeConversation.id}`,
                    })
                  }
                  className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                  title={`Voice Call ${currentDisplayName}`}
                >
                  <Phone className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    startCall({
                      peerId:
                        userRole === 'patient'
                          ? activeConversation.doctorId
                          : activeConversation.patientId || 'patient-demo',
                      peerName: currentDisplayName,
                      peerSubtitle:
                        userRole === 'patient' ? activeConversation.specialty : 'Patient Consultation',
                      mode: 'video',
                      roomId: `call-chat-${activeConversation.id}`,
                    })
                  }
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
                  title={`Video Call ${currentDisplayName}`}
                >
                  <Video className="w-4 h-4" />
                  <span className="hidden sm:inline">Video Call</span>
                </button>
                <div className="hidden lg:flex items-center gap-2 text-xs text-primary-700 bg-primary-50 px-3 py-1.5 rounded-full font-medium">
                  <ShieldCheck className="w-4 h-4 text-primary-600" />
                  Verified Channel
                </div>
              </div>
            </div>

            {/* Non-emergency disclaimer banner */}
            <div className="px-4 py-2 bg-amber-50 border-b border-amber-200 text-amber-900 text-[11px] flex items-center justify-center gap-2 text-center">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
              <span>
                <strong>Not for emergencies:</strong> In case of urgent medical symptoms, please call <strong>112</strong> immediately.
              </span>
            </div>

            {/* Message History */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-1">
              {activeMessages.map((msg) => {
                const isOwn =
                  msg.senderId === user?.uid ||
                  (userRole === 'patient' && msg.senderId === 'patient-demo') ||
                  (userRole === 'doctor' && msg.senderId === 'd1');
                return <MessageBubble key={msg.id} message={msg} isOwn={isOwn} />;
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input Box */}
            <form onSubmit={handleSendMessage} className="p-3 sm:p-4 bg-white border-t border-gray-100 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Type a message to ${currentDisplayName}...`}
                className="input-field text-sm flex-1 py-2.5"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="btn-primary py-2.5 px-5 flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
            <p className="text-sm">Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}

