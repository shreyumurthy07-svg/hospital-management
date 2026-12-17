import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  Sparkles,
  Bot,
  User,
  X,
  ExternalLink,
  AlertCircle,
  Minimize2,
  Maximize2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { demoDoctors, specialties } from '../../data/demoData';

const SUGGESTED_QUERIES = [
  'Find a heart specialist near me',
  'Who is available tomorrow?',
  'How do I book an appointment?',
  'Show pediatricians in Hubli',
  'Find orthopedic doctors with lowest fee',
];

export default function VoiceAssistant({ isFloating = true, onClose }) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Hi! I'm your healthcare navigation assistant. How can I help you find the right specialist doctor today?",
      suggestions: [
        'Find a heart specialist near me',
        'Show doctors available this week',
        'How to book an appointment',
      ],
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [isThinking, setIsThinking] = useState(false);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        processUserQuery(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          toast.error('Microphone access denied. Please type your query.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  // Text to Speech
  const speakText = (text) => {
    if (!ttsEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast.error('Voice input is not supported in this browser. Please type below.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.warn(err);
      }
    }
  };

  // Assistant Query Processing Logic
  const processUserQuery = (query) => {
    const q = query.toLowerCase().trim();
    if (!q) return;

    // Add user message
    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsThinking(true);

    setTimeout(() => {
      let botResponse = '';
      let actionLink = null;
      let actionLabel = null;
      let suggestions = [];

      // Emergency keywords
      if (
        q.includes('chest pain') ||
        q.includes('heart attack') ||
        q.includes('stroke') ||
        q.includes('emergency') ||
        q.includes('unconscious') ||
        q.includes('severe bleeding')
      ) {
        botResponse =
          '⚠️ URGENT NOTICE: This sounds like a medical emergency! Please call 112 immediately or visit the nearest hospital emergency room. Do not wait for an online appointment.';
        suggestions = ['Call 112 Emergency', 'Find Nearest Hospital'];
      }
      // Heart / Cardiologist
      else if (q.includes('heart') || q.includes('cardio')) {
        botResponse =
          'I found top cardiologists in our network, including Dr. Ananya Sharma at City Care Hospital, Dharwad. Would you like to view cardiologists?';
        actionLink = '/patient/search?specialty=cardiology';
        actionLabel = 'View All Cardiologists';
        suggestions = ['Book Dr. Ananya Sharma', 'Cardiologists in Hubli'];
      }
      // Brain / Neurologist
      else if (q.includes('brain') || q.includes('headache') || q.includes('neuro')) {
        botResponse =
          'We have specialist neurologists such as Dr. Rajesh Kumar at LifeLine Medical Centre, Hubli. You can inspect available dates and book a consultation.';
        actionLink = '/patient/search?specialty=neurology';
        actionLabel = 'Explore Neurologists';
      }
      // Skin / Dermatologist
      else if (q.includes('skin') || q.includes('derma') || q.includes('acne') || q.includes('rash')) {
        botResponse =
          'Dr. Priya Desai is an experienced dermatologist at City Care Hospital who offers both in-person and online video consultations.';
        actionLink = '/patient/search?specialty=dermatology';
        actionLabel = 'View Dermatologists';
      }
      // Child / Pediatrics
      else if (q.includes('child') || q.includes('baby') || q.includes('pediatric')) {
        botResponse =
          'Dr. Meena Iyer is our top-rated pediatrician at LifeLine Medical Centre with 12 years of clinical experience in child healthcare.';
        actionLink = '/patient/search?specialty=pediatrics';
        actionLabel = 'View Pediatricians';
      }
      // Orthopedic / Bone / Joint
      else if (q.includes('bone') || q.includes('joint') || q.includes('knee') || q.includes('ortho')) {
        botResponse =
          'Dr. Vikram Patil specializes in joint replacements and orthopedic care at Green Valley Hospital, Belgaum.';
        actionLink = '/patient/search?specialty=orthopedics';
        actionLabel = 'View Orthopedic Specialists';
      }
      // How to book appointment
      else if (q.includes('how') && (q.includes('book') || q.includes('appointment'))) {
        botResponse =
          'Booking is quick: 1) Search for your required specialty, 2) Select your preferred doctor, 3) Pick an available date and time slot, 4) Confirm booking. You will instantly receive an SMS confirmation.';
        actionLink = '/patient/search';
        actionLabel = 'Find a Doctor Now';
        suggestions = ['Cardiologists nearby', 'View my appointments'];
      }
      // Availability tomorrow
      else if (q.includes('tomorrow') || q.includes('available') || q.includes('today')) {
        botResponse =
          'Doctors with slots this week include Dr. Ananya Sharma (Cardiology), Dr. Rajesh Kumar (Neurology), and Dr. Meena Iyer (Pediatrics).';
        actionLink = '/patient/search?sortBy=experience';
        actionLabel = 'Browse Available Slots';
      }
      // Greeting
      else if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
        botResponse =
          'Hello! I can guide you to verified specialist doctors in smaller cities and towns. Tell me what symptoms or medical specialty you need assistance with.';
        suggestions = [
          'Find a cardiologist',
          'Find a pediatrician',
          'Show nearby hospitals',
        ];
      }
      // Fallback
      else {
        botResponse =
          "I can assist you in finding specialist doctors across various medical fields, checking hospital facilities, and scheduling consultations. What specialty or city are you interested in?";
        actionLink = '/patient/search';
        actionLabel = 'Browse All Specialists';
        suggestions = [
          'Cardiologist near me',
          'Pediatrician in Hubli',
          'Dermatologist online',
        ];
      }

      const botMsg = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: botResponse,
        actionLink,
        actionLabel,
        suggestions,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsThinking(false);
      speakText(botResponse);
    }, 700);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      processUserQuery(inputText);
    }
  };

  return (
    <div
      className={`bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col ${
        isFloating ? 'w-full max-w-md h-[550px]' : 'w-full max-w-4xl h-[650px] mx-auto'
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-teal-700 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-accent-300" />
          </div>
          <div>
            <h3 className="font-bold text-sm sm:text-base leading-tight flex items-center gap-1.5">
              Healthcare AI Assistant
              <Sparkles className="w-3.5 h-3.5 text-accent-300" />
            </h3>
            <p className="text-[11px] text-primary-100">Specialist Navigation & Guidance</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* TTS Toggle */}
          <button
            onClick={() => {
              if (ttsEnabled && window.speechSynthesis) window.speechSynthesis.cancel();
              setTtsEnabled(!ttsEnabled);
            }}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            title={ttsEnabled ? 'Mute speech' : 'Unmute speech'}
          >
            {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-white/50" />}
          </button>

          {isFloating && onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Safety Notice Banner */}
      <div className="px-3.5 py-1.5 bg-emerald-50 border-b border-emerald-100 text-emerald-900 text-[10px] sm:text-[11px] flex items-center gap-1.5">
        <AlertCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
        <span>Medical guidance only. Does not replace professional clinical diagnosis.</span>
      </div>

      {/* Chat Thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className="flex items-start gap-2 max-w-[85%]">
              {m.sender === 'bot' && (
                <div className="w-7 h-7 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-primary-600 text-white rounded-br-none shadow-sm'
                    : 'bg-white text-gray-800 rounded-bl-none border border-gray-200/80 shadow-sm'
                }`}
              >
                <p>{m.text}</p>

                {m.actionLink && (
                  <button
                    onClick={() => navigate(m.actionLink)}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-primary-700 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    {m.actionLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Clickable Suggestions */}
            {m.suggestions && m.suggestions.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2 ml-9">
                {m.suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => processUserQuery(s)}
                    className="text-[11px] bg-white hover:bg-primary-50 text-gray-700 hover:text-primary-800 border border-gray-200 hover:border-primary-300 px-2.5 py-1 rounded-full transition-all shadow-2xs"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Bot className="w-4 h-4 text-primary-600 animate-bounce" />
            <span>Assistant is thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested quick chips */}
      <div className="px-3 py-2 bg-white border-t border-gray-100 overflow-x-auto flex gap-1.5 scrollbar-none">
        {SUGGESTED_QUERIES.slice(0, 3).map((sq, i) => (
          <button
            key={i}
            onClick={() => processUserQuery(sq)}
            className="text-[11px] whitespace-nowrap bg-gray-100 hover:bg-gray-200 text-gray-600 px-2.5 py-1 rounded-lg transition-colors flex-shrink-0"
          >
            {sq}
          </button>
        ))}
      </div>

      {/* Input area */}
      <form onSubmit={handleFormSubmit} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleListening}
          className={`p-2.5 rounded-xl transition-all ${
            isListening
              ? 'bg-red-500 text-white animate-pulse shadow-md ring-4 ring-red-100'
              : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
          }`}
          title={isListening ? 'Stop listening' : 'Start voice input'}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={isListening ? 'Listening to speech...' : 'Type or ask by voice...'}
          className="input-field py-2 text-xs sm:text-sm flex-1"
        />

        <button
          type="submit"
          disabled={!inputText.trim()}
          className="btn-primary py-2.5 px-4 text-xs disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

