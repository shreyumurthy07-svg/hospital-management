const notificationsData = [
  {
    id: 'n1',
    userId: 'patient-demo',
    title: 'Appointment Confirmed',
    message: 'Your consultation with Dr. Ananya Sharma has been confirmed.',
    read: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'n2',
    userId: 'patient-demo',
    title: 'Reminder',
    message: 'Please arrive 15 minutes prior to your hospital visit.',
    read: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

export const notificationsStore = new Map(notificationsData.map((n) => [n.id, n]));

export async function getNotifications(req, res) {
  try {
    const list = Array.from(notificationsStore.values());
    return res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error retrieving notifications.' });
  }
}

export async function markAsRead(req, res) {
  try {
    const notif = notificationsStore.get(req.params.id);
    if (notif) notif.read = true;
    return res.json({ success: true, message: 'Notification marked as read.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error updating notification.' });
  }
}

