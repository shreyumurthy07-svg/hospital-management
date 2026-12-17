// ============================================================
// MediConnect — SMS Service
// Sends appointment confirmation & general SMS notifications.
// Gracefully degrades when credentials are not configured.
// ============================================================

import axios from 'axios';

const SMS_PROVIDER = process.env.SMS_PROVIDER || '';
const SMS_API_KEY = process.env.SMS_API_KEY || '';
const SMS_SENDER_ID = process.env.SMS_SENDER_ID || 'MEDCNT';

/**
 * Send a raw SMS message. Never throws — returns a result object.
 *
 * @param {string} phone  – Recipient phone number (E.164 or local format)
 * @param {string} message – SMS body text
 * @returns {Promise<{sent: boolean, reason?: string, response?: any}>}
 */
export async function sendSMS(phone, message) {
  if (!SMS_PROVIDER || !SMS_API_KEY) {
    console.log(`📱 SMS not configured — would have sent to ${phone}: "${message}"`);
    return { sent: false, reason: 'SMS credentials not configured' };
  }

  try {
    let response;

    switch (SMS_PROVIDER.toLowerCase()) {
      case 'twilio': {
        const accountSid = process.env.SMS_ACCOUNT_SID || '';
        response = await axios.post(
          `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
          new URLSearchParams({
            To: phone,
            From: SMS_SENDER_ID,
            Body: message,
          }),
          {
            auth: { username: accountSid, password: SMS_API_KEY },
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          }
        );
        break;
      }

      case 'textlocal': {
        response = await axios.post('https://api.textlocal.in/send/', null, {
          params: {
            apikey: SMS_API_KEY,
            numbers: phone.replace(/^\+91/, ''),
            message,
            sender: SMS_SENDER_ID,
          },
        });
        break;
      }

      case 'msg91': {
        response = await axios.post(
          'https://api.msg91.com/api/v5/flow/',
          { recipients: [{ mobiles: phone }], body: message },
          { headers: { authkey: SMS_API_KEY, 'Content-Type': 'application/json' } }
        );
        break;
      }

      default:
        console.warn(`⚠️  Unknown SMS provider: ${SMS_PROVIDER}`);
        return { sent: false, reason: `Unknown SMS provider: ${SMS_PROVIDER}` };
    }

    console.log(`✅ SMS sent to ${phone} via ${SMS_PROVIDER}`);
    return { sent: true, response: response?.data };
  } catch (error) {
    console.warn(`⚠️  SMS sending failed for ${phone}:`, error.message);
    return { sent: false, reason: error.message };
  }
}

/**
 * Send an appointment confirmation SMS to the patient.
 *
 * @param {object} appointment – Must contain patientPhone, doctorName, specialty,
 *                               hospitalName, date, time, id
 * @returns {Promise<{sent: boolean, reason?: string}>}
 */
export async function sendAppointmentConfirmation(appointment) {
  const {
    patientPhone,
    doctorName = 'Doctor',
    specialty = '',
    hospitalName = 'Hospital',
    date = '',
    time = '',
    id = '',
  } = appointment;

  if (!patientPhone) {
    console.log('📱 No patient phone provided — skipping SMS');
    return { sent: false, reason: 'No patient phone number provided' };
  }

  const message =
    `MediConnect: Your appointment is confirmed with ${doctorName}, ` +
    `${specialty}, at ${hospitalName} on ${date} at ${time}. ` +
    `Appointment ID: ${id}. Please arrive on time.`;

  return sendSMS(patientPhone, message);
}

export default { sendSMS, sendAppointmentConfirmation };
