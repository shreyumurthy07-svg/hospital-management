import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'mediconnect-dev-secret-change-this';

// Pre-seeded demo users with hashed passwords
const salt = bcrypt.genSaltSync(10);
const usersStore = new Map([
  [
    'patient@demo.com',
    {
      uid: 'patient-demo',
      email: 'patient@demo.com',
      passwordHash: bcrypt.hashSync('patient123', salt),
      name: 'Demo Patient',
      phone: '+91 98765 43210',
      role: 'patient',
      createdAt: new Date().toISOString(),
    },
  ],
  [
    'doctor@demo.com',
    {
      uid: 'd1',
      email: 'doctor@demo.com',
      passwordHash: bcrypt.hashSync('doctor123', salt),
      name: 'Dr. Ananya Sharma',
      phone: '+91 98765 00001',
      role: 'doctor',
      doctorId: 'd1',
      verified: true,
      createdAt: new Date().toISOString(),
    },
  ],
  [
    'admin@demo.com',
    {
      uid: 'admin-demo',
      email: 'admin@demo.com',
      passwordHash: bcrypt.hashSync('admin123', salt),
      name: 'MediConnect Admin',
      phone: '+91 98765 99999',
      role: 'admin',
      createdAt: new Date().toISOString(),
    },
  ],
]);

function generateToken(user) {
  return jwt.sign(
    {
      uid: user.uid,
      email: user.email,
      role: user.role,
      name: user.name,
      doctorId: user.doctorId,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export async function register(req, res) {
  try {
    const { name, email, password, phone, role, specialty, qualifications, licenseNumber, experience, hospitalId, department } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    if (usersStore.has(normalizedEmail)) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const allowedRoles = ['patient', 'doctor', 'admin'];
    const assignedRole = allowedRoles.includes(role) ? role : 'patient';
    const uidPrefix = assignedRole === 'doctor' ? 'd' : assignedRole === 'admin' ? 'a' : 'p';
    const uid = `${uidPrefix}-${Date.now()}`;
    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = {
      uid,
      name,
      email: normalizedEmail,
      phone: phone || '',
      passwordHash,
      role: assignedRole,
      ...(assignedRole === 'doctor' && {
        doctorId: uid,
        specialty: specialty || 'general',
        qualifications: qualifications || 'MBBS',
        licenseNumber: licenseNumber || '',
        experience: Number(experience) || 0,
        hospitalId: hospitalId || 'h1',
        verified: false,
      }),
      ...(assignedRole === 'admin' && {
        department: department || 'Hospital Administration',
      }),
      createdAt: new Date().toISOString(),
    };

    usersStore.set(normalizedEmail, newUser);

    if (assignedRole === 'doctor') {
      return res.status(201).json({
        success: true,
        pendingApproval: true,
        message: 'Doctor registration submitted. You can sign in once Admin approves your license number.',
        user: {
          uid: newUser.uid,
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
          role: newUser.role,
          verified: false,
          doctorId: newUser.doctorId,
        },
      });
    }

    const token = generateToken(newUser);

    return res.status(201).json({
      success: true,
      message: 'Account registered successfully.',
      token,
      user: {
        uid: newUser.uid,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        ...(newUser.doctorId && { doctorId: newUser.doctorId }),
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ success: false, message: 'Server error during registration.' });
  }
}

export async function login(req, res) {
  try {
    const { email, password, role: expectedRole } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = usersStore.get(normalizedEmail);

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (expectedRole && user.role !== expectedRole) {
      const label = user.role.charAt(0).toUpperCase() + user.role.slice(1);
      return res.status(403).json({
        success: false,
        message: `This account is registered as a ${label}. Please sign in from the ${label} login portal.`,
      });
    }

    if (user.role === 'doctor' && user.verified === false) {
      return res.status(403).json({
        success: false,
        message: 'Your doctor account is pending Admin approval. Please wait for your Medical License Number to be verified.',
      });
    }

    if (user.role === 'patient' && user.status === 'suspended') {
      return res.status(403).json({
        success: false,
        message: 'Your patient account has been suspended by an administrator. Please contact support to reactivate it.',
      });
    }

    const token = generateToken(user);

    return res.json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        uid: user.uid,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        doctorId: user.doctorId,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: 'Server error during login.' });
  }
}

export async function getProfile(req, res) {
  try {
    const user = Array.from(usersStore.values()).find((u) => u.uid === req.user.uid);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.json({
      success: true,
      user: {
        uid: user.uid,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        doctorId: user.doctorId,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error retrieving profile.' });
  }
}

export async function updateProfile(req, res) {
  try {
    const { name, phone } = req.body;
    const user = Array.from(usersStore.values()).find((u) => u.uid === req.user.uid);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;

    return res.json({
      success: true,
      message: 'Profile updated.',
      user: {
        uid: user.uid,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error updating profile.' });
  }
}

export { usersStore };

