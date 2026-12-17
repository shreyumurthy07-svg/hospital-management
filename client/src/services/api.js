const API_BASE = '/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('mediconnect_token');
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('mediconnect_token', token);
    } else {
      localStorage.removeItem('mediconnect_token');
    }
  }

  async request(endpoint, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || `Request failed with status ${res.status}`);
      }

      return data;
    } catch (error) {
      if (error.message === 'Failed to fetch') {
        // Backend not running — fall back to demo mode
        console.warn(`API call to ${endpoint} failed — using demo mode`);
        return null;
      }
      throw error;
    }
  }

  // Auth
  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  async updateProfile(data) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Doctors
  async getDoctors(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/doctors?${query}`);
  }

  async getDoctor(id) {
    return this.request(`/doctors/${id}`);
  }

  async updateDoctorProfile(data) {
    return this.request('/doctors/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async updateAvailability(data) {
    return this.request('/doctors/availability', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Appointments
  async bookAppointment(data) {
    return this.request('/appointments', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAppointments(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/appointments?${query}`);
  }

  async updateAppointment(id, data) {
    return this.request(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async cancelAppointment(id) {
    return this.request(`/appointments/${id}/cancel`, {
      method: 'POST',
    });
  }

  // Hospitals
  async getHospitals(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/hospitals?${query}`);
  }

  async getHospital(id) {
    return this.request(`/hospitals/${id}`);
  }

  // Chat
  async getConversations() {
    return this.request('/chat/conversations');
  }

  async getMessages(conversationId) {
    return this.request(`/chat/conversations/${conversationId}/messages`);
  }

  async sendMessage(conversationId, text) {
    return this.request(`/chat/conversations/${conversationId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  }

  async startConversation(doctorId) {
    return this.request('/chat/conversations', {
      method: 'POST',
      body: JSON.stringify({ doctorId }),
    });
  }

  // Admin
  async getAdminStats() {
    return this.request('/admin/stats');
  }

  async getPendingDoctors() {
    return this.request('/admin/doctors/pending');
  }

  async verifyDoctor(doctorId, action) {
    return this.request(`/admin/doctors/${doctorId}/verify`, {
      method: 'POST',
      body: JSON.stringify({ action }),
    });
  }

  async getAllUsers(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/admin/users?${query}`);
  }

  async getAllAppointments(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/admin/appointments?${query}`);
  }

  // Notifications
  async getNotifications() {
    return this.request('/notifications');
  }

  async markNotificationRead(id) {
    return this.request(`/notifications/${id}/read`, { method: 'POST' });
  }
}

const api = new ApiService();
export default api;

