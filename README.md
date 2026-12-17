# MediConnect — AI-Powered Specialist Doctor Finder for Smaller Cities

> **Mini Project:** MediConnect  
> **Problem Statement:** "Why is finding specialist doctors in smaller cities hard?"  
> **Solution:** A modern, accessible healthcare web application connecting tier-2/3 city patients with verified specialist doctors, hospital affiliations, real-time availability slots, voice navigation, direct doctor communication, and guaranteed appointment confirmations.

---

## 🌟 Key Features

1. **Healthcare Landing Page**
   - Clean, professional medical aesthetic with soft green (`#279d74`), blue, and teal accents.
   - Hero section with motivational messaging: *"THE RIGHT SPECIALIST. CLOSER TO YOU."*
   - Health awareness section addressing specialist scarcity, long-distance travel, and appointment uncertainty in smaller towns.
   - 4-step "How It Works" guide and responsive feature showcases.
   - Role-selection entry cards for **Patient**, **Doctor**, and **Admin**.

2. **Role-Based Authentication & Authorization**
   - Role-based route protection (`patient`, `doctor`, `admin`).
   - Pre-seeded instant demo credentials:
     - **Patient:** `patient@demo.com` / `patient123`
     - **Doctor:** `doctor@demo.com` / `doctor123`
     - **Admin:** `admin@demo.com` / `admin123`
   - Patient self-registration with mobile number and validation.
   - Doctor credentials require administrative verification before displaying public verified badges.

3. **Geolocation & Location-Based Discovery**
   - Browser Geolocation API integration with automatic reverse geocoding via OpenStreetMap / Nominatim.
   - Manual town/city selection with search dropdown (Dharwad, Hubli, Belgaum, Davangere, Gulbarga, Sangli).
   - Distance calculation using the Haversine formula to surface regional specialists within travelable reach.

4. **Specialist Doctor Directory & Profiles**
   - 12 medical specialty categories: Cardiology, Neurology, Dermatology, Orthopedics, Pediatrics, Gynecology, Ophthalmology, ENT, Psychiatry, Endocrinology, Oncology, General Medicine.
   - Comprehensive doctor profiles with degrees, verified experience, languages spoken, bio, consultation fee, and hospital affiliation.
   - Filter by specialty, city, consultation mode (In-Person / Online video), maximum fee, and verified status.

5. **Appointment Booking Engine**
   - 4-step booking workflow: Mode selection ➔ Date picker ➔ Guaranteed 30-min time slot ➔ Confirmation.
   - Double-booking prevention algorithm on the backend.
   - Downloadable text appointment receipt with booking reference ID.
   - Cancellation and rescheduling management.

6. **AI Healthcare Navigation Voice Assistant**
   - Built-in Web Speech API integration (Speech-to-Text & Text-to-Speech).
   - Natural language healthcare navigation without requiring expensive third-party tokens.
   - Safety checks: clearly marked as non-emergency guidance; alerts patient to dial **112** for critical symptoms.
   - Interactive suggestion chips and doctor quick-links.

7. **Patient-Doctor Messaging**
   - Dedicated communication channel for pre-consultation inquiries.
   - Emergency warning disclaimers and verified channel indicators.
   - Real-time Socket.IO architecture readiness.

8. **Doctor Dashboard**
   - Today's appointment schedule with live patient queue.
   - Working hours and weekly availability slot configurator.
   - Consultation fee editor and practice profile management.

9. **Admin Control Center**
   - Key platform metrics (total patients, doctors, appointments, hospitals).
   - Doctor credential review pipeline (Approve / Revoke verification status).
   - Partner hospital facilities directory (create, update, delete clinics and hospitals).
   - Medical specialty taxonomy manager.
   - Complete consultation audit log with status controls.

10. **SMS Notification Engine**
    - Automatic SMS delivery triggers upon booking confirmation.
    - Pluggable provider architecture supporting Fast2SMS, MSG91, TextLocal, and Twilio.
    - Graceful console development fallback when SMS credentials are not configured.

---

## 🏗️ Project Architecture

```
mediconnect/
├── client/                     # Vite + React 18 Frontend
│   ├── public/
│   │   ├── favicon.svg
│   │   └── ...
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/          # Admin UI components
│   │   │   ├── ai-assistant/   # Voice Assistant widget
│   │   │   ├── auth/           # Login & Registration forms
│   │   │   ├── chat/           # Chat window, list & bubbles
│   │   │   ├── common/         # Location selector, spinner, bell
│   │   │   ├── doctor/         # Doctor dashboard & schedule
│   │   │   ├── landing/        # Hero, Navbar, Awareness, Footer
│   │   │   ├── layout/         # Responsive sidebar DashboardLayout
│   │   │   └── patient/        # DoctorCard, etc.
│   │   ├── contexts/           # AuthContext (Firebase + Demo Auth)
│   │   ├── data/               # Verified demonstration seed data
│   │   ├── hooks/              # useGeolocation
│   │   ├── pages/              # Lazy-loaded route pages
│   │   │   ├── admin/          # Admin dashboard & management pages
│   │   │   ├── doctor/         # Doctor dashboard, schedule, messages
│   │   │   ├── patient/        # Patient search, profile, booking
│   │   │   ├── AuthPage.jsx
│   │   │   └── LandingPage.jsx
│   │   ├── services/           # API client
│   │   ├── utils/              # Formatting & helper utilities
│   │   ├── App.jsx             # React Router v6 routing
│   │   ├── index.css           # Tailwind base styles & components
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                     # Node.js + Express.js Backend
│   ├── config/                 # Firebase Admin SDK configuration
│   ├── controllers/            # Auth, Doctors, Appointments, Chat, Admin
│   ├── middleware/             # JWT auth & role-based access control
│   ├── routes/                 # REST API endpoints (/api/*)
│   ├── services/               # SMS & Geocoding integrations
│   ├── utils/                  # Firestore seed script
│   ├── package.json
│   └── server.js               # Express + Socket.IO server
│
├── .env.example                # Sample environment configuration
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)

### 2. Running the Client
Open a terminal in `mediconnect/client`:
```bash
cd client
npm install
npm run dev
```
The frontend starts at: `http://localhost:5173`

### 3. Running the Backend Server
Open a second terminal in `mediconnect/server`:
```bash
cd server
npm install
npm run dev
```
The backend starts at: `http://localhost:5000` (Health Check: `http://localhost:5000/api/health`)

---

## 🔑 Demo Accounts (Out-of-the-Box)

No database setup or registration is required to test all features:

| Role | Email | Password | Dashboard Features |
| :--- | :--- | :--- | :--- |
| **Patient** | `patient@demo.com` | `patient123` | Search doctors, location filter, book slots, AI voice assistant, chat |
| **Doctor** | `doctor@demo.com` | `doctor123` | Schedule view, appointments, slot availability management, patient chat |
| **Admin** | `admin@demo.com` | `admin123` | Approve doctor certifications, hospital management, audit bookings |

*Note: You can also register a brand new patient account through the registration form.*

---

## 📱 College Presentation Highlights

When demonstrating this project to examiners or college evaluators, highlight:
1. **The Regional Healthcare Problem:** Show the Health Awareness section illustrating why finding specialists in tier-2/3 cities like Hubli, Dharwad, or Belgaum is difficult.
2. **Automated Geolocation Detection:** Demonstrate the browser location detector finding the nearest specialist within travel distance.
3. **AI Voice Navigation:** Click the microphone button and ask *"Find a heart specialist near me"* or *"Who is available tomorrow?"* to demonstrate spoken speech-to-text and voice responses.
4. **End-to-End Booking with Instant Receipt:** Select a slot for Dr. Ananya Sharma, book, and download the formatted confirmation receipt.
5. **Role-Based Security:** Log in as Doctor or Admin to demonstrate how dashboards and administrative controls are protected.

