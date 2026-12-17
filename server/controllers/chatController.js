import { doctorsStore } from './doctorController.js';

const conversationsData = [
  {
    id: 'conv-001',
    patientId: 'patient-demo',
    patientName: 'Demo Patient',
    doctorId: 'd1',
    doctorName: 'Dr. Ananya Sharma',
    specialty: 'Cardiologist',
    lastMessage: 'Please bring your previous ECG reports.',
    lastMessageTime: new Date(Date.now() - 3600000).toISOString(),
    unread: 1,
  },
];

const messagesData = {
  'conv-001': [
    { id: 'm1', senderId: 'patient-demo', text: 'Hello Doctor, I wanted to ask about my upcoming appointment.', timestamp: new Date(Date.now() - 7200000).toISOString() },
    { id: 'm2', senderId: 'd1', text: 'Hello! Yes, how can I help you?', timestamp: new Date(Date.now() - 5400000).toISOString() },
    { id: 'm3', senderId: 'patient-demo', text: 'Should I bring any previous reports?', timestamp: new Date(Date.now() - 3700000).toISOString() },
    { id: 'm4', senderId: 'd1', text: 'Please bring your previous ECG reports.', timestamp: new Date(Date.now() - 3600000).toISOString() },
  ],
};

export const conversationsStore = new Map(conversationsData.map((c) => [c.id, c]));
export const messagesStore = new Map(Object.entries(messagesData));

export async function getConversations(req, res) {
  try {
    const list = Array.from(conversationsStore.values());
    return res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error retrieving conversations.' });
  }
}

export async function getMessages(req, res) {
  try {
    const { id } = req.params;
    const msgs = messagesStore.get(id) || [];
    return res.json({ success: true, count: msgs.length, data: msgs });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error retrieving messages.' });
  }
}

export async function sendMessage(req, res) {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Message text is required.' });
    }

    const newMsg = {
      id: `m-${Date.now()}`,
      senderId: req.user?.uid || 'user',
      text: text.trim(),
      timestamp: new Date().toISOString(),
    };

    const currentMsgs = messagesStore.get(id) || [];
    currentMsgs.push(newMsg);
    messagesStore.set(id, currentMsgs);

    const conv = conversationsStore.get(id);
    if (conv) {
      conv.lastMessage = text.trim();
      conv.lastMessageTime = newMsg.timestamp;
    }

    return res.status(201).json({ success: true, data: newMsg });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error sending message.' });
  }
}

export async function startConversation(req, res) {
  try {
    const { doctorId } = req.body;
    if (!doctorId) {
      return res.status(400).json({ success: false, message: 'Doctor ID is required.' });
    }

    const doctor = doctorsStore.get(doctorId);
    const id = `conv-${Date.now()}`;
    const newConv = {
      id,
      patientId: req.user?.uid || 'patient-demo',
      patientName: req.user?.name || 'Patient',
      doctorId,
      doctorName: doctor?.name || 'Doctor',
      specialty: doctor?.specialty || 'General',
      lastMessage: 'Conversation created',
      lastMessageTime: new Date().toISOString(),
      unread: 0,
    };

    conversationsStore.set(id, newConv);
    messagesStore.set(id, []);

    return res.status(201).json({ success: true, data: newConv });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error starting conversation.' });
  }
}

