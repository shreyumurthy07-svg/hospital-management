// ============================================================
// MediConnect — Demo / Seed Data
// All data here is fictional and for demonstration only.
// ============================================================

export const specialties = [
  { id: 'cardiology', name: 'Cardiologist', icon: '❤️', description: 'Heart and cardiovascular system specialists' },
  { id: 'neurology', name: 'Neurologist', icon: '🧠', description: 'Brain, spine and nervous system specialists' },
  { id: 'dermatology', name: 'Dermatologist', icon: '🩹', description: 'Skin, hair and nail specialists' },
  { id: 'orthopedics', name: 'Orthopedic Specialist', icon: '🦴', description: 'Bone, joint and muscle specialists' },
  { id: 'pediatrics', name: 'Pediatrician', icon: '👶', description: 'Child and adolescent health specialists' },
  { id: 'gynecology', name: 'Gynecologist', icon: '🤱', description: 'Women\'s health specialists' },
  { id: 'ophthalmology', name: 'Ophthalmologist', icon: '👁️', description: 'Eye care specialists' },
  { id: 'ent', name: 'ENT Specialist', icon: '👂', description: 'Ear, nose and throat specialists' },
  { id: 'psychiatry', name: 'Psychiatrist', icon: '🧘', description: 'Mental health specialists' },
  { id: 'endocrinology', name: 'Endocrinologist', icon: '⚕️', description: 'Hormone and metabolic disorder specialists' },
  { id: 'oncology', name: 'Oncologist', icon: '🎗️', description: 'Cancer treatment specialists' },
  { id: 'general', name: 'General Physician', icon: '🩺', description: 'Primary care and general medicine' },
];

export const KARNATAKA_DISTRICTS = [
  { name: 'Bagalkot', lat: 16.1691, lng: 75.6615, aliases: ['bagalkot', 'bagalkote'] },
  { name: 'Ballari', lat: 15.1394, lng: 76.9214, aliases: ['ballari', 'bellary'] },
  { name: 'Belagavi', lat: 15.8497, lng: 74.4977, aliases: ['belagavi', 'belgaum'] },
  { name: 'Bengaluru Rural', lat: 13.2846, lng: 77.5946, aliases: ['bengaluru rural', 'bangalore rural', 'devanahalli', 'doddaballapura', 'nelamangala'] },
  { name: 'Bengaluru Urban', lat: 12.9716, lng: 77.5946, aliases: ['bengaluru urban', 'bengaluru', 'bangalore', 'bangalore urban'] },
  { name: 'Bidar', lat: 17.9104, lng: 77.5199, aliases: ['bidar'] },
  { name: 'Chamarajanagar', lat: 11.9261, lng: 76.9437, aliases: ['chamarajanagar', 'chamrajnagar'] },
  { name: 'Chikkaballapur', lat: 13.4355, lng: 77.7315, aliases: ['chikkaballapur', 'chikkaballapura', 'chikballapur'] },
  { name: 'Chikkamagaluru', lat: 13.3161, lng: 75.7720, aliases: ['chikkamagaluru', 'chikmagalur'] },
  { name: 'Chitradurga', lat: 14.2251, lng: 76.3980, aliases: ['chitradurga'] },
  { name: 'Dakshina Kannada', lat: 12.9141, lng: 74.8560, aliases: ['dakshina kannada', 'mangalore', 'mangaluru'] },
  { name: 'Davanagere', lat: 14.4644, lng: 75.9218, aliases: ['davanagere', 'davangere'] },
  { name: 'Dharwad', lat: 15.4589, lng: 75.0078, aliases: ['dharwad', 'hubli', 'hubballi', 'hubli-dharwad'] },
  { name: 'Gadag', lat: 15.4315, lng: 75.6355, aliases: ['gadag', 'gadag-betageri'] },
  { name: 'Hassan', lat: 13.0033, lng: 76.1004, aliases: ['hassan'] },
  { name: 'Haveri', lat: 14.7951, lng: 75.3991, aliases: ['haveri', 'ranebennur'] },
  { name: 'Kalaburagi', lat: 17.3297, lng: 76.8343, aliases: ['kalaburagi', 'gulbarga'] },
  { name: 'Kodagu', lat: 12.4244, lng: 75.7382, aliases: ['kodagu', 'coorg', 'madikeri'] },
  { name: 'Kolar', lat: 13.1362, lng: 78.1291, aliases: ['kolar', 'kgf'] },
  { name: 'Koppal', lat: 15.3547, lng: 76.1548, aliases: ['koppal', 'gangavathi'] },
  { name: 'Mandya', lat: 12.5218, lng: 76.8951, aliases: ['mandya'] },
  { name: 'Mysuru', lat: 12.2958, lng: 76.6394, aliases: ['mysuru', 'mysore'] },
  { name: 'Raichur', lat: 16.2120, lng: 77.3439, aliases: ['raichur'] },
  { name: 'Ramanagara', lat: 12.7150, lng: 77.2813, aliases: ['ramanagara', 'ramanagar', 'channapatna'] },
  { name: 'Shivamogga', lat: 13.9299, lng: 75.5681, aliases: ['shivamogga', 'shimoga', 'bhadravati', 'sagara'] },
  { name: 'Tumakuru', lat: 13.3379, lng: 77.1173, aliases: ['tumakuru', 'tumkur'] },
  { name: 'Udupi', lat: 13.3409, lng: 74.7421, aliases: ['udupi', 'manipal', 'kundapura'] },
  { name: 'Uttara Kannada', lat: 14.8136, lng: 74.1297, aliases: ['uttara kannada', 'karwar', 'sirsi', 'kumta'] },
  { name: 'Vijayanagara', lat: 15.2689, lng: 76.3909, aliases: ['vijayanagara', 'hospet', 'hosapete'] },
  { name: 'Vijayapura', lat: 16.8302, lng: 75.7100, aliases: ['vijayapura', 'bijapur'] },
  { name: 'Yadgir', lat: 16.7702, lng: 77.1376, aliases: ['yadgir', 'yadgiri'] },
];

export const demoHospitals = [
  {
    id: 'h1',
    name: 'City Care Hospital',
    address: '45, MG Road, Dharwad',
    city: 'Dharwad',
    district: 'Dharwad',
    state: 'Karnataka',
    pincode: '580001',
    phone: '+91 836 244 1000',
    lat: 15.4589,
    lng: 75.0078,
    type: 'Multi-Specialty Hospital',
    rating: 4.3,
    image: null,
  },
  {
    id: 'h2',
    name: 'LifeLine Medical Centre',
    address: '12, Station Road, Hubli',
    city: 'Hubli',
    district: 'Dharwad',
    state: 'Karnataka',
    pincode: '580020',
    phone: '+91 836 235 2000',
    lat: 15.3647,
    lng: 75.1240,
    type: 'Multi-Specialty Hospital',
    rating: 4.5,
    image: null,
  },
  {
    id: 'h3',
    name: 'Green Valley Hospital',
    address: '78, College Road, Belgaum',
    city: 'Belgaum',
    district: 'Belagavi',
    state: 'Karnataka',
    pincode: '590001',
    phone: '+91 831 246 3000',
    lat: 15.8497,
    lng: 74.4977,
    type: 'General Hospital',
    rating: 4.1,
    image: null,
  },
  {
    id: 'h4',
    name: 'Sunrise Health Clinic',
    address: '23, Market Road, Davangere',
    city: 'Davangere',
    district: 'Davanagere',
    state: 'Karnataka',
    pincode: '577001',
    phone: '+91 819 223 4000',
    lat: 14.4644,
    lng: 75.9218,
    type: 'Clinic',
    rating: 4.0,
    image: null,
  },
  {
    id: 'h5',
    name: 'Sai Specialty Hospital',
    address: '56, Ring Road, Gulbarga',
    city: 'Gulbarga',
    district: 'Kalaburagi',
    state: 'Karnataka',
    pincode: '585101',
    phone: '+91 847 227 5000',
    lat: 17.3297,
    lng: 76.8343,
    type: 'Specialty Hospital',
    rating: 4.2,
    image: null,
  },
  {
    id: 'h6',
    name: 'Patel Nursing Home',
    address: '9, Gandhi Chowk, Sangli',
    city: 'Sangli',
    district: 'Sangli',
    state: 'Maharashtra',
    pincode: '416416',
    phone: '+91 233 267 6000',
    lat: 16.8524,
    lng: 74.5815,
    type: 'Nursing Home',
    rating: 3.9,
    image: null,
  },
  {
    id: 'h7',
    name: 'Apex Super Specialty Hospital',
    address: '102, Indiranagar, Bangalore',
    city: 'Bangalore',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    pincode: '560038',
    phone: '+91 80 2520 1000',
    lat: 12.9716,
    lng: 77.5946,
    type: 'Super Specialty Hospital',
    rating: 4.7,
    image: null,
  },
  {
    id: 'h8',
    name: 'Coastal Care Hospital',
    address: '14, Kankanady, Mangalore',
    city: 'Mangalore',
    district: 'Dakshina Kannada',
    state: 'Karnataka',
    pincode: '575002',
    phone: '+91 824 243 2000',
    lat: 12.9141,
    lng: 74.8560,
    type: 'Multi-Specialty Hospital',
    rating: 4.4,
    image: null,
  },
  {
    id: 'h9',
    name: 'Royal City Health Centre',
    address: '55, Sayyaji Rao Road, Mysore',
    city: 'Mysore',
    district: 'Mysuru',
    state: 'Karnataka',
    pincode: '570001',
    phone: '+91 821 242 3000',
    lat: 12.2958,
    lng: 76.6394,
    type: 'General Hospital',
    rating: 4.3,
    image: null,
  },
  {
    id: 'h10',
    name: 'Sahyadri Narayana Multispecialty Hospital',
    address: 'Kuvempu Road, Jail Circle, Shivamogga',
    city: 'Shivamogga',
    district: 'Shivamogga',
    state: 'Karnataka',
    pincode: '577201',
    phone: '+91 8182 271 000',
    lat: 13.9299,
    lng: 75.5681,
    type: 'Multi-Specialty Hospital',
    rating: 4.7,
    image: null,
  },
  {
    id: 'h11',
    name: 'Nanjappa Multi-Specialty Hospital',
    address: 'B.H. Road, Vidyanagar, Shivamogga',
    city: 'Shivamogga',
    district: 'Shivamogga',
    state: 'Karnataka',
    pincode: '577203',
    phone: '+91 8182 224 500',
    lat: 13.9362,
    lng: 75.5764,
    type: 'Multi-Specialty Hospital',
    rating: 4.6,
    image: null,
  },
  {
    id: 'h12',
    name: 'Sharavathi Medical Institute',
    address: 'Gopala Gowda Extension, Shivamogga',
    city: 'Shivamogga',
    district: 'Shivamogga',
    state: 'Karnataka',
    pincode: '577205',
    phone: '+91 8182 255 800',
    lat: 13.9185,
    lng: 75.5562,
    type: 'Specialty Hospital',
    rating: 4.5,
    image: null,
  },
];

export const demoDoctors = [
  {
    id: 'd1',
    name: 'Dr. Ananya Sharma',
    specialty: 'cardiology',
    qualifications: 'MBBS, MD (Cardiology), DM',
    experience: 14,
    hospitalId: 'h1',
    consultationFee: 800,
    bio: 'Experienced cardiologist specializing in interventional cardiology and heart failure management. Committed to providing quality cardiac care in tier-2 cities.',
    avatar: null,
    verified: true,
    rating: 4.8,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Kannada'],
    availability: generateAvailability(),
  },
  {
    id: 'd2',
    name: 'Dr. Rajesh Kumar',
    specialty: 'neurology',
    qualifications: 'MBBS, MD (Neurology)',
    experience: 10,
    hospitalId: 'h2',
    consultationFee: 700,
    bio: 'Neurologist with expertise in headache disorders, epilepsy, and stroke management.',
    avatar: null,
    verified: true,
    rating: 4.6,
    consultationModes: ['in-person'],
    languages: ['English', 'Hindi'],
    availability: generateAvailability(),
  },
  {
    id: 'd3',
    name: 'Dr. Priya Desai',
    specialty: 'dermatology',
    qualifications: 'MBBS, MD (Dermatology)',
    experience: 8,
    hospitalId: 'h1',
    consultationFee: 600,
    bio: 'Dermatologist specializing in clinical dermatology, cosmetic procedures, and skin allergy management.',
    avatar: null,
    verified: true,
    rating: 4.7,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Kannada', 'Marathi'],
    availability: generateAvailability(),
  },
  {
    id: 'd4',
    name: 'Dr. Vikram Patil',
    specialty: 'orthopedics',
    qualifications: 'MBBS, MS (Orthopedics)',
    experience: 16,
    hospitalId: 'h3',
    consultationFee: 900,
    bio: 'Orthopedic surgeon specializing in joint replacement, sports injuries, and spine surgery.',
    avatar: null,
    verified: true,
    rating: 4.5,
    consultationModes: ['in-person'],
    languages: ['English', 'Hindi', 'Kannada'],
    availability: generateAvailability(),
  },
  {
    id: 'd5',
    name: 'Dr. Meena Iyer',
    specialty: 'pediatrics',
    qualifications: 'MBBS, MD (Pediatrics), Fellowship in Neonatology',
    experience: 12,
    hospitalId: 'h2',
    consultationFee: 500,
    bio: 'Pediatrician with special interest in newborn care and childhood vaccinations.',
    avatar: null,
    verified: true,
    rating: 4.9,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Tamil'],
    availability: generateAvailability(),
  },
  {
    id: 'd6',
    name: 'Dr. Sunita Rao',
    specialty: 'gynecology',
    qualifications: 'MBBS, MS (OBG), DNB',
    experience: 18,
    hospitalId: 'h4',
    consultationFee: 700,
    bio: 'Experienced gynecologist and obstetrician providing comprehensive women\'s health care.',
    avatar: null,
    verified: true,
    rating: 4.6,
    consultationModes: ['in-person'],
    languages: ['English', 'Hindi', 'Kannada'],
    availability: generateAvailability(),
  },
  {
    id: 'd7',
    name: 'Dr. Arjun Reddy',
    specialty: 'ophthalmology',
    qualifications: 'MBBS, MS (Ophthalmology)',
    experience: 9,
    hospitalId: 'h5',
    consultationFee: 550,
    bio: 'Ophthalmologist specializing in cataract surgery, glaucoma management, and diabetic retinopathy.',
    avatar: null,
    verified: true,
    rating: 4.4,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Telugu'],
    availability: generateAvailability(),
  },
  {
    id: 'd8',
    name: 'Dr. Kavitha Nair',
    specialty: 'ent',
    qualifications: 'MBBS, MS (ENT)',
    experience: 7,
    hospitalId: 'h1',
    consultationFee: 600,
    bio: 'ENT specialist with expertise in sinus surgery, hearing disorders, and throat conditions.',
    avatar: null,
    verified: false,
    rating: 4.3,
    consultationModes: ['in-person'],
    languages: ['English', 'Hindi', 'Malayalam'],
    availability: generateAvailability(),
  },
  {
    id: 'd9',
    name: 'Dr. Sanjay Gupta',
    specialty: 'psychiatry',
    qualifications: 'MBBS, MD (Psychiatry)',
    experience: 11,
    hospitalId: 'h2',
    consultationFee: 800,
    bio: 'Psychiatrist specializing in anxiety, depression, and stress-related disorders. Provides a supportive and confidential environment.',
    avatar: null,
    verified: true,
    rating: 4.7,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi'],
    availability: generateAvailability(),
  },
  {
    id: 'd10',
    name: 'Dr. Lakshmi Venkatesh',
    specialty: 'endocrinology',
    qualifications: 'MBBS, MD (Medicine), DM (Endocrinology)',
    experience: 13,
    hospitalId: 'h3',
    consultationFee: 750,
    bio: 'Endocrinologist specializing in diabetes, thyroid disorders, and hormonal imbalances.',
    avatar: null,
    verified: true,
    rating: 4.5,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Kannada'],
    availability: generateAvailability(),
  },
  {
    id: 'd11',
    name: 'Dr. Amit Joshi',
    specialty: 'oncology',
    qualifications: 'MBBS, MD (Medicine), DM (Oncology)',
    experience: 15,
    hospitalId: 'h5',
    consultationFee: 1000,
    bio: 'Medical oncologist with expertise in chemotherapy protocols and cancer treatment planning.',
    avatar: null,
    verified: true,
    rating: 4.6,
    consultationModes: ['in-person'],
    languages: ['English', 'Hindi', 'Marathi'],
    availability: generateAvailability(),
  },
  {
    id: 'd12',
    name: 'Dr. Fatima Sheikh',
    specialty: 'general',
    qualifications: 'MBBS, MD (General Medicine)',
    experience: 6,
    hospitalId: 'h6',
    consultationFee: 400,
    bio: 'General physician providing comprehensive primary care and preventive health services.',
    avatar: null,
    verified: true,
    rating: 4.3,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Hindi', 'Urdu', 'Marathi'],
    availability: generateAvailability(),
  },
  {
    id: 'd13',
    name: 'Dr. Ramesh Patil',
    specialty: 'cardiology',
    qualifications: 'MBBS, MD, DM (Cardiology)',
    experience: 12,
    hospitalId: 'h4',
    consultationFee: 750,
    bio: 'Cardiologist with extensive experience in hypertension, angiography, and lifestyle cardiac care in Davangere.',
    avatar: null,
    verified: true,
    rating: 4.7,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Kannada', 'Hindi'],
    availability: generateAvailability(),
  },
  {
    id: 'd14',
    name: 'Dr. Pooja Patil',
    specialty: 'dermatology',
    qualifications: 'MBBS, DVD, MD (Dermatology)',
    experience: 9,
    hospitalId: 'h5',
    consultationFee: 500,
    bio: 'Skin specialist focusing on infectious skin diseases, pediatric dermatology, and acne treatments in Gulbarga.',
    avatar: null,
    verified: true,
    rating: 4.6,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Kannada', 'Hindi'],
    availability: generateAvailability(),
  },
  {
    id: 'd15',
    name: 'Dr. Sachin Jadhav',
    specialty: 'orthopedics',
    qualifications: 'MBBS, MS (Orthopedics), DNB',
    experience: 11,
    hospitalId: 'h6',
    consultationFee: 650,
    bio: 'Orthopedic surgeon handling trauma, joint pain management, and fracture rehabilitation in Sangli.',
    avatar: null,
    verified: true,
    rating: 4.5,
    consultationModes: ['in-person'],
    languages: ['Marathi', 'Hindi', 'English'],
    availability: generateAvailability(),
  },
  {
    id: 'd16',
    name: 'Dr. Arvind Swamy',
    specialty: 'cardiology',
    qualifications: 'MBBS, MD, DM, FACC',
    experience: 18,
    hospitalId: 'h7',
    consultationFee: 1100,
    bio: 'Senior consultant cardiologist specializing in complex angioplasties and preventative heart health.',
    avatar: null,
    verified: true,
    rating: 4.9,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Kannada', 'Tamil'],
    availability: generateAvailability(),
  },
  {
    id: 'd17',
    name: 'Dr. Shalini Hegde',
    specialty: 'neurology',
    qualifications: 'MBBS, MD, DM (Neurology)',
    experience: 14,
    hospitalId: 'h7',
    consultationFee: 1000,
    bio: 'Neurologist providing advanced treatment for neuromuscular disorders and migraine management.',
    avatar: null,
    verified: true,
    rating: 4.8,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Kannada', 'Hindi'],
    availability: generateAvailability(),
  },
  {
    id: 'd18',
    name: 'Dr. Rohan D\'Souza',
    specialty: 'orthopedics',
    qualifications: 'MBBS, MS (Ortho), Fellowship in Arthroscopy',
    experience: 10,
    hospitalId: 'h8',
    consultationFee: 700,
    bio: 'Specialist in sports injury, arthroscopic knee reconstruction, and shoulder repairs in Mangalore.',
    avatar: null,
    verified: true,
    rating: 4.7,
    consultationModes: ['in-person'],
    languages: ['English', 'Kannada', 'Konkani'],
    availability: generateAvailability(),
  },
  {
    id: 'd19',
    name: 'Dr. Nisha Kamath',
    specialty: 'pediatrics',
    qualifications: 'MBBS, DCH, MD (Pediatrics)',
    experience: 8,
    hospitalId: 'h8',
    consultationFee: 600,
    bio: 'Compassionate pediatrician focusing on developmental milestones and pediatric nutrition.',
    avatar: null,
    verified: true,
    rating: 4.8,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Kannada', 'Hindi'],
    availability: generateAvailability(),
  },
  {
    id: 'd20',
    name: 'Dr. Suresh Urs',
    specialty: 'general',
    qualifications: 'MBBS, MD (General Medicine)',
    experience: 15,
    hospitalId: 'h9',
    consultationFee: 500,
    bio: 'Senior physician dedicated to holistic primary care and chronic disease management in Mysore.',
    avatar: null,
    verified: true,
    rating: 4.6,
    consultationModes: ['in-person', 'online'],
    languages: ['English', 'Kannada'],
    availability: generateAvailability(),
  },
  {
    id: 'd21',
    name: 'Dr. Harish Gowda',
    specialty: 'cardiology',
    qualifications: 'MBBS, MD, DM (Cardiology)',
    licenseNumber: 'KMC-2011-78421',
    experience: 15,
    hospitalId: 'h10',
    consultationFee: 700,
    bio: 'Senior interventional cardiologist serving Shivamogga and Malnad region with expertise in heart care and hypertension.',
    avatar: null,
    verified: true,
    rating: 4.9,
    consultationModes: ['in-person', 'online'],
    languages: ['Kannada', 'English', 'Hindi'],
    availability: generateAvailability(),
  },
  {
    id: 'd22',
    name: 'Dr. Spoorthi Bhat',
    specialty: 'gynecology',
    qualifications: 'MBBS, MS (OBG)',
    licenseNumber: 'KMC-2015-82914',
    experience: 11,
    hospitalId: 'h10',
    consultationFee: 600,
    bio: 'Consultant obstetrician and gynecologist specializing in maternal health and minimally invasive care in Shivamogga.',
    avatar: null,
    verified: true,
    rating: 4.8,
    consultationModes: ['in-person', 'online'],
    languages: ['Kannada', 'English'],
    availability: generateAvailability(),
  },
  {
    id: 'd23',
    name: 'Dr. Manjunath Hegde',
    specialty: 'orthopedics',
    qualifications: 'MBBS, MS (Orthopedics)',
    licenseNumber: 'KMC-2013-65109',
    experience: 13,
    hospitalId: 'h11',
    consultationFee: 650,
    bio: 'Orthopedic specialist in joint replacement, fracture trauma, and sports medicine at Nanjappa Hospital, Shivamogga.',
    avatar: null,
    verified: true,
    rating: 4.7,
    consultationModes: ['in-person'],
    languages: ['Kannada', 'English', 'Hindi'],
    availability: generateAvailability(),
  },
  {
    id: 'd24',
    name: 'Dr. Kavya Murthy',
    specialty: 'pediatrics',
    qualifications: 'MBBS, MD (Pediatrics)',
    licenseNumber: 'KMC-2017-91304',
    experience: 9,
    hospitalId: 'h11',
    consultationFee: 500,
    bio: 'Pediatrician dedicated to newborn care, childhood immunizations, and adolescent wellness in Shivamogga.',
    avatar: null,
    verified: true,
    rating: 4.8,
    consultationModes: ['in-person', 'online'],
    languages: ['Kannada', 'English'],
    availability: generateAvailability(),
  },
  {
    id: 'd25',
    name: 'Dr. Vinayak Kulkarni',
    specialty: 'neurology',
    qualifications: 'MBBS, MD, DM (Neurology)',
    licenseNumber: 'KMC-2014-74052',
    experience: 12,
    hospitalId: 'h12',
    consultationFee: 800,
    bio: 'Neurologist providing specialized stroke, migraine, and epilepsy management in Shivamogga.',
    avatar: null,
    verified: true,
    rating: 4.7,
    consultationModes: ['in-person', 'online'],
    languages: ['Kannada', 'English', 'Hindi'],
    availability: generateAvailability(),
  },
];

/**
 * Generate realistic-looking availability slots for the next 14 days
 */
function generateAvailability() {
  const slots = [];
  const today = new Date();

  for (let day = 1; day <= 14; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() + day);

    // Skip some Sundays randomly
    if (date.getDay() === 0 && Math.random() > 0.3) continue;

    const daySlots = [];
    const morningSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30'];
    const afternoonSlots = ['14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];
    const eveningSlots = ['18:00', '18:30', '19:00', '19:30'];

    // Randomly select some slots as available
    [...morningSlots, ...afternoonSlots, ...eveningSlots].forEach(time => {
      if (Math.random() > 0.35) {
        daySlots.push({
          time,
          available: Math.random() > 0.2,
        });
      }
    });

    if (daySlots.length > 0) {
      slots.push({
        date: date.toISOString().split('T')[0],
        dayOfWeek: date.toLocaleDateString('en-US', { weekday: 'long' }),
        slots: daySlots,
      });
    }
  }

  return slots;
}

const DOCTORS_KEY = 'mediconnect_doctors';
const HOSPITALS_KEY = 'mediconnect_hospitals';
const APPOINTMENTS_KEY = 'mediconnect_appointments';
const SPECIALTIES_KEY = 'mediconnect_specialties';
const PATIENTS_KEY = 'mediconnect_patients';
const ACCOUNTS_KEY = 'mediconnect_accounts';
const SESSION_KEY = 'mediconnect_session';

const CITY_ALIASES = {
  bengaluru: 'Bangalore',
  'bengaluru urban': 'Bengaluru Urban',
  'bangalore urban': 'Bengaluru Urban',
  bangalore: 'Bangalore',
  'bengaluru rural': 'Bengaluru Rural',
  'bangalore rural': 'Bengaluru Rural',
  hubballi: 'Hubli',
  hubli: 'Hubli',
  'hubli-dharwad': 'Hubli',
  belagavi: 'Belagavi',
  belgaum: 'Belgaum',
  mysuru: 'Mysuru',
  mysore: 'Mysore',
  mangaluru: 'Mangalore',
  mangalore: 'Mangalore',
  'dakshina kannada': 'Dakshina Kannada',
  kalaburagi: 'Kalaburagi',
  gulbarga: 'Gulbarga',
  davanagere: 'Davanagere',
  davangere: 'Davangere',
  miraj: 'Sangli',
  sangli: 'Sangli',
  shivamogga: 'Shivamogga',
  shimoga: 'Shivamogga',
  vijayapura: 'Vijayapura',
  bijapur: 'Vijayapura',
  ballari: 'Ballari',
  bellary: 'Ballari',
  tumakuru: 'Tumakuru',
  tumkur: 'Tumakuru',
  chikkamagaluru: 'Chikkamagaluru',
  chikmagalur: 'Chikkamagaluru',
  chikkaballapur: 'Chikkaballapur',
  chikkaballapura: 'Chikkaballapur',
  vijayanagara: 'Vijayanagara',
  hospet: 'Vijayanagara',
  hosapete: 'Vijayanagara',
  'uttara kannada': 'Uttara Kannada',
  karwar: 'Uttara Kannada',
  kodagu: 'Kodagu',
  coorg: 'Kodagu',
  madikeri: 'Kodagu',
  dharwad: 'Dharwad',
};

const CITY_COORDS = {
  ...Object.fromEntries(KARNATAKA_DISTRICTS.map((d) => [d.name.toLowerCase(), { lat: d.lat, lng: d.lng }])),
  hubli: { lat: 15.3647, lng: 75.1240 },
  belgaum: { lat: 15.8497, lng: 74.4977 },
  davangere: { lat: 14.4644, lng: 75.9218 },
  gulbarga: { lat: 17.3297, lng: 76.8343 },
  sangli: { lat: 16.8524, lng: 74.5815 },
  bangalore: { lat: 12.9716, lng: 77.5946 },
  mangalore: { lat: 12.9141, lng: 74.8560 },
  mysore: { lat: 12.2958, lng: 76.6394 },
  shimoga: { lat: 13.9299, lng: 75.5681 },
  kolhapur: { lat: 16.7050, lng: 74.2433 },
  pune: { lat: 18.5204, lng: 73.8567 },
  mumbai: { lat: 19.0760, lng: 72.8777 },
  hyderabad: { lat: 17.3850, lng: 78.4867 },
  chennai: { lat: 13.0827, lng: 80.2707 },
  delhi: { lat: 28.6139, lng: 77.2090 },
  goa: { lat: 15.4909, lng: 73.8278 },
  panaji: { lat: 15.4909, lng: 73.8278 },
};

const SEED_LICENSES = {
  d1: 'KMC-2010-41820',
  d2: 'KMC-2014-52910',
  d3: 'KMC-2016-61042',
  d4: 'KMC-2009-38411',
  d5: 'KMC-2013-49203',
  d6: 'KMC-2007-29104',
  d7: 'KMC-2015-55821',
  d8: 'KMC-2018-71409',
  d9: 'KMC-2013-50188',
  d10: 'KMC-2012-46720',
  d11: 'KMC-2010-43195',
  d12: 'MMC-2019-84210',
  d13: 'KMC-2012-47901',
  d14: 'KMC-2015-58322',
  d15: 'MMC-2013-51290',
  d16: 'KMC-2006-27401',
  d17: 'KMC-2011-44908',
  d18: 'KMC-2014-54120',
  d19: 'KMC-2016-62987',
  d20: 'KMC-2009-39812',
};

const SEED_PATIENTS = [
  { id: 'patient-demo', name: 'Demo Patient', email: 'patient@demo.com', phone: '+91 9876543210', city: 'Dharwad', bloodGroup: 'O+', registered: '2026-10-01', appointmentsCount: 2, status: 'active' },
  { id: 'p1', name: 'Ramesh Patil', email: 'ramesh.patil@example.com', phone: '+91 98450 11223', city: 'Dharwad', bloodGroup: 'A+', registered: '2026-10-12', appointmentsCount: 4, status: 'active' },
  { id: 'p2', name: 'Sita Verma', email: 'sita.verma@example.com', phone: '+91 99801 33445', city: 'Hubli', bloodGroup: 'B+', registered: '2026-10-18', appointmentsCount: 2, status: 'active' },
  { id: 'p3', name: 'Deepak Rao', email: 'deepak.rao@example.com', phone: '+91 97412 55667', city: 'Belgaum', bloodGroup: 'O+', registered: '2026-10-22', appointmentsCount: 1, status: 'active' },
  { id: 'p4', name: 'Ananya Deshmukh', email: 'ananya.d@example.com', phone: '+91 94481 77889', city: 'Davangere', bloodGroup: 'AB+', registered: '2026-10-25', appointmentsCount: 3, status: 'active' },
  { id: 'p5', name: 'Vikram Joshi', email: 'vikram.j@example.com', phone: '+91 98860 99001', city: 'Gulbarga', bloodGroup: 'B-', registered: '2026-10-28', appointmentsCount: 0, status: 'active' },
  { id: 'p6', name: 'Kavita Nayak', email: 'kavita.n@example.com', phone: '+91 94802 22334', city: 'Sangli', bloodGroup: 'A-', registered: '2026-11-01', appointmentsCount: 1, status: 'active' },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage parse error
  }
  return null;
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota error
  }
}

export function normalizeCityName(cityName) {
  if (!cityName) return '';
  const base = String(cityName)
    .split(',')[0]
    .replace(/\s+district$/i, '')
    .trim();
  const alias = CITY_ALIASES[base.toLowerCase()];
  return alias || base;
}

export function resolveKarnatakaDistrict(rawName) {
  if (!rawName) return null;
  const cleaned = String(rawName)
    .split(',')[0]
    .replace(/\s+district$/i, '')
    .trim()
    .toLowerCase();
  const match = KARNATAKA_DISTRICTS.find(
    (d) =>
      d.name.toLowerCase() === cleaned ||
      d.aliases.some((a) => a === cleaned || cleaned.includes(a))
  );
  return match ? match.name : null;
}

export function findNearestKarnatakaDistrict(lat, lng) {
  let best = KARNATAKA_DISTRICTS[0];
  let bestDist = Infinity;
  for (const d of KARNATAKA_DISTRICTS) {
    const dist = calculateDistance(lat, lng, d.lat, d.lng);
    if (dist < bestDist) {
      bestDist = dist;
      best = d;
    }
  }
  return { district: best.name, distance: bestDist };
}

export function resolveCityCoords(cityName) {
  if (!cityName) return null;
  const normalized = normalizeCityName(cityName);
  const key = normalized.toLowerCase();

  // Check Karnataka district table
  const kaDistrict = KARNATAKA_DISTRICTS.find(
    (d) => d.name.toLowerCase() === key || d.aliases.includes(key)
  );

  // Check stored hospitals first
  const hospitals = getHospitals();
  const hospMatch = hospitals.find(
    (h) =>
      (normalizeCityName(h.city).toLowerCase() === key ||
        (h.district && h.district.toLowerCase() === key)) &&
      h.lat != null &&
      h.lng != null
  );
  if (hospMatch) {
    return { lat: hospMatch.lat, lng: hospMatch.lng };
  }

  if (kaDistrict) {
    return { lat: kaDistrict.lat, lng: kaDistrict.lng };
  }

  return CITY_COORDS[key] || null;
}

export async function geocodeCityOnline(cityName) {
  const local = resolveCityCoords(cityName);
  if (local) return local;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cityName)}&format=json&limit=1`
    );
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        displayName: data[0].display_name,
      };
    }
  } catch {
    // ignore offline/network errors
  }
  return null;
}

export function getSpecialties() {
  const stored = readStorage(SPECIALTIES_KEY);
  if (stored) return stored;
  writeStorage(SPECIALTIES_KEY, specialties);
  return [...specialties];
}

export function saveSpecialties(list) {
  writeStorage(SPECIALTIES_KEY, list);
  return list;
}

export function getHospitals() {
  const stored = readStorage(HOSPITALS_KEY);
  if (stored) {
    // Merge any new seed hospitals and backfill district metadata
    const seedMap = new Map(demoHospitals.map((h) => [h.id, h]));
    let changed = false;
    const enriched = stored.map((h) => {
      const seed = seedMap.get(h.id);
      if (!h.district) {
        changed = true;
        return {
          ...h,
          district: seed?.district || resolveKarnatakaDistrict(h.city) || h.city,
        };
      }
      return h;
    });
    const existingIds = new Set(enriched.map((h) => h.id));
    const missing = demoHospitals.filter((h) => !existingIds.has(h.id));
    if (missing.length > 0 || changed) {
      const merged = [...enriched, ...missing];
      writeStorage(HOSPITALS_KEY, merged);
      return merged;
    }
    return enriched;
  }
  writeStorage(HOSPITALS_KEY, demoHospitals);
  return [...demoHospitals];
}

export function saveHospitals(list) {
  writeStorage(HOSPITALS_KEY, list);
  return list;
}

export function addHospital(hospital) {
  const hospitals = getHospitals();
  const coords = resolveCityCoords(hospital.city) || { lat: 15.45, lng: 75.0 };
  const next = [{ ...hospital, lat: hospital.lat ?? coords.lat, lng: hospital.lng ?? coords.lng }, ...hospitals];
  return saveHospitals(next);
}

export function deleteHospital(id) {
  const hospitals = getHospitals().filter((h) => h.id !== id);
  return saveHospitals(hospitals);
}

export function getDoctors() {
  let doctors = readStorage(DOCTORS_KEY);
  if (!doctors) {
    doctors = demoDoctors.map((d) => ({ ...d }));
  } else {
    // Backfill seed doctors if missing
    const existingIds = new Set(doctors.map((d) => d.id));
    const missingSeeds = demoDoctors.filter((d) => !existingIds.has(d.id));
    if (missingSeeds.length > 0) {
      doctors = [...doctors, ...missingSeeds];
    }
  }

  // Sync any doctor accounts registered in mediconnect_accounts
  const accounts = readStorage(ACCOUNTS_KEY) || [];
  let changed = false;

  // Backfill licenseNumber on seed doctors if missing
  doctors = doctors.map((d) => {
    if (!d.licenseNumber && SEED_LICENSES[d.id]) {
      changed = true;
      return { ...d, licenseNumber: SEED_LICENSES[d.id] };
    }
    return d;
  });

  accounts
    .filter((acc) => acc.role === 'doctor')
    .forEach((acc) => {
      const match = doctors.find(
        (d) =>
          d.id === acc.id ||
          (acc.doctorId && d.id === acc.doctorId) ||
          (acc.email && d.email && d.email.toLowerCase() === acc.email.toLowerCase())
      );
      if (!match) {
        doctors.unshift({
          id: acc.doctorId || acc.id,
          name: acc.name,
          email: acc.email,
          phone: acc.phone || '',
          specialty: acc.specialty || 'general',
          qualifications: acc.qualifications || 'MBBS',
          licenseNumber: acc.licenseNumber || '',
          experience: Number(acc.experience) || 0,
          hospitalId: acc.hospitalId || 'h1',
          consultationFee: Number(acc.consultationFee) || 500,
          bio: acc.bio || 'Specialist doctor on MediConnect.',
          avatar: null,
          verified: acc.verified ?? false,
          rating: acc.rating ?? 4.8,
          consultationModes: acc.consultationModes || ['in-person', 'online'],
          languages: acc.languages || ['English', 'Hindi'],
          availability: generateAvailability(),
        });
        changed = true;
      } else if (acc.licenseNumber && !match.licenseNumber) {
        match.licenseNumber = acc.licenseNumber;
        changed = true;
      }
    });

  // Ensure every doctor has availability
  doctors = doctors.map((d) =>
    d.availability && d.availability.length > 0 ? d : { ...d, availability: generateAvailability() }
  );

  if (changed || !readStorage(DOCTORS_KEY)) {
    writeStorage(DOCTORS_KEY, doctors);
  }
  return doctors;
}

export function saveDoctors(list) {
  writeStorage(DOCTORS_KEY, list);
  return list;
}

export function upsertDoctor(doctorData) {
  const doctors = getDoctors();
  const idx = doctors.findIndex(
    (d) =>
      d.id === doctorData.id ||
      (doctorData.doctorId && d.id === doctorData.doctorId) ||
      (doctorData.email && d.email && d.email.toLowerCase() === doctorData.email.toLowerCase())
  );

  let saved;
  if (idx !== -1) {
    saved = {
      ...doctors[idx],
      ...doctorData,
      id: doctors[idx].id,
      availability:
        doctorData.availability ||
        doctors[idx].availability ||
        generateAvailability(),
    };
    doctors[idx] = saved;
  } else {
    saved = {
      id: doctorData.id || `doc-${Date.now()}`,
      name: doctorData.name || 'Doctor',
      email: doctorData.email || '',
      phone: doctorData.phone || '',
      specialty: doctorData.specialty || 'general',
      qualifications: doctorData.qualifications || 'MBBS',
      licenseNumber: doctorData.licenseNumber || '',
      experience: Number(doctorData.experience) || 0,
      hospitalId: doctorData.hospitalId || 'h1',
      consultationFee: Number(doctorData.consultationFee) || 500,
      bio: doctorData.bio || 'Specialist doctor on MediConnect.',
      avatar: null,
      verified: doctorData.verified ?? false,
      rating: doctorData.rating ?? 4.8,
      consultationModes: doctorData.consultationModes || ['in-person', 'online'],
      languages: doctorData.languages || ['English', 'Hindi'],
      availability: doctorData.availability || generateAvailability(),
    };
    doctors.unshift(saved);
  }

  writeStorage(DOCTORS_KEY, doctors);
  return saved;
}

export function updateDoctorVerification(doctorId, verified) {
  const doctors = getDoctors();
  let targetDoc = null;
  const updated = doctors.map((d) => {
    if (d.id === doctorId) {
      targetDoc = { ...d, verified };
      return targetDoc;
    }
    return d;
  });
  writeStorage(DOCTORS_KEY, updated);

  // Sync verification state into mediconnect_accounts & current session
  if (targetDoc) {
    const accounts = readStorage(ACCOUNTS_KEY);
    if (accounts) {
      const updatedAccs = accounts.map((acc) =>
        acc.id === doctorId ||
        acc.doctorId === doctorId ||
        (targetDoc.email && acc.email?.toLowerCase() === targetDoc.email.toLowerCase())
          ? { ...acc, verified }
          : acc
      );
      writeStorage(ACCOUNTS_KEY, updatedAccs);
    }
    try {
      const sessionRaw = localStorage.getItem(SESSION_KEY);
      if (sessionRaw) {
        const session = JSON.parse(sessionRaw);
        if (
          session.id === doctorId ||
          session.doctorId === doctorId ||
          (targetDoc.email && session.email?.toLowerCase() === targetDoc.email.toLowerCase())
        ) {
          localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, verified }));
        }
      }
    } catch {
      // ignore
    }
  }
  return updated;
}

export function removeDoctor(doctorId) {
  const target = getDoctors().find((d) => d.id === doctorId);
  const updated = getDoctors().filter((d) => d.id !== doctorId);
  writeStorage(DOCTORS_KEY, updated);

  if (target) {
    const accounts = readStorage(ACCOUNTS_KEY);
    if (accounts) {
      const filteredAccs = accounts.filter(
        (acc) =>
          acc.id !== doctorId &&
          acc.doctorId !== doctorId &&
          !(target.email && acc.email?.toLowerCase() === target.email.toLowerCase())
      );
      writeStorage(ACCOUNTS_KEY, filteredAccs);
    }
  }
  return updated;
}

export function getApprovedDoctors() {
  return getDoctors().filter((d) => d.verified === true);
}

export function getPatients() {
  let patients = readStorage(PATIENTS_KEY);
  let changed = false;
  if (!patients) {
    patients = [...SEED_PATIENTS];
    changed = true;
  } else {
    const existingIds = new Set(patients.map((p) => p.id));
    const missingSeeds = SEED_PATIENTS.filter((p) => !existingIds.has(p.id));
    if (missingSeeds.length > 0) {
      patients = [...missingSeeds, ...patients];
      changed = true;
    }
  }

  const accounts = readStorage(ACCOUNTS_KEY) || [];
  accounts
    .filter((acc) => acc.role === 'patient')
    .forEach((acc) => {
      const idx = patients.findIndex(
        (p) => p.id === acc.id || (p.email && acc.email && p.email.toLowerCase() === acc.email.toLowerCase())
      );
      if (idx === -1) {
        patients.unshift({
          id: acc.id,
          name: acc.name,
          email: acc.email,
          phone: acc.phone || '+91 98765 00000',
          city: acc.city || 'Dharwad',
          bloodGroup: acc.bloodGroup || 'O+',
          registered: (acc.createdAt || new Date().toISOString()).split('T')[0],
          appointmentsCount: 0,
          status: acc.status || 'active',
        });
        changed = true;
      }
    });

  if (changed || !readStorage(PATIENTS_KEY)) {
    writeStorage(PATIENTS_KEY, patients);
  }
  return patients;
}

export function savePatients(list) {
  writeStorage(PATIENTS_KEY, list);
  return list;
}

export function upsertPatient(patientData) {
  const patients = getPatients();
  const idx = patients.findIndex(
    (p) =>
      p.id === patientData.id ||
      (patientData.email && p.email && p.email.toLowerCase() === patientData.email.toLowerCase())
  );

  let saved;
  if (idx !== -1) {
    saved = {
      ...patients[idx],
      name: patientData.name || patients[idx].name,
      email: patientData.email || patients[idx].email,
      phone: patientData.phone !== undefined ? patientData.phone : patients[idx].phone,
      city: patientData.city !== undefined ? patientData.city : patients[idx].city,
      bloodGroup: patientData.bloodGroup !== undefined ? patientData.bloodGroup : patients[idx].bloodGroup,
      status: patientData.status || patients[idx].status || 'active',
    };
    patients[idx] = saved;
  } else {
    saved = {
      id: patientData.id || `user-${Date.now()}`,
      name: patientData.name || 'Patient',
      email: patientData.email || '',
      phone: patientData.phone || '+91 98765 00000',
      city: patientData.city || 'Dharwad',
      bloodGroup: patientData.bloodGroup || 'O+',
      registered: (patientData.createdAt || new Date().toISOString()).split('T')[0],
      appointmentsCount: 0,
      status: patientData.status || 'active',
    };
    patients.unshift(saved);
  }

  writeStorage(PATIENTS_KEY, patients);

  // Propagate updated patient name/phone/city to stored appointments so Doctor & Admin appointment views stay synced
  const storedAppointments = readStorage(APPOINTMENTS_KEY) || [...demoAppointments];
  let apptsChanged = false;
  const updatedAppts = storedAppointments.map((apt) => {
    const matches =
      apt.patientId === saved.id ||
      (saved.email && apt.patientEmail && apt.patientEmail.toLowerCase() === saved.email.toLowerCase());
    if (matches) {
      apptsChanged = true;
      return {
        ...apt,
        patientName: saved.name,
        patientPhone: saved.phone || apt.patientPhone,
        patientEmail: saved.email || apt.patientEmail,
      };
    }
    return apt;
  });
  if (apptsChanged) {
    writeStorage(APPOINTMENTS_KEY, updatedAppts);
  }

  return saved;
}

export function updatePatientStatus(patientId, nextStatus) {
  const patients = getPatients();
  let targetPatient = null;
  const updated = patients.map((p) => {
    if (p.id === patientId) {
      targetPatient = { ...p, status: nextStatus };
      return targetPatient;
    }
    return p;
  });
  writeStorage(PATIENTS_KEY, updated);

  if (targetPatient) {
    const accounts = readStorage(ACCOUNTS_KEY);
    if (accounts) {
      const updatedAccs = accounts.map((acc) =>
        acc.id === patientId ||
        (targetPatient.email && acc.email?.toLowerCase() === targetPatient.email.toLowerCase())
          ? { ...acc, status: nextStatus }
          : acc
      );
      writeStorage(ACCOUNTS_KEY, updatedAccs);
    }

    try {
      const sessionRaw = localStorage.getItem(SESSION_KEY);
      if (sessionRaw) {
        const session = JSON.parse(sessionRaw);
        const isCurrentSession =
          session.id === patientId ||
          (targetPatient.email && session.email?.toLowerCase() === targetPatient.email.toLowerCase());
        if (isCurrentSession) {
          if (nextStatus === 'suspended') {
            localStorage.removeItem(SESSION_KEY);
          } else {
            localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, status: nextStatus }));
          }
        }
      }
    } catch {
      // ignore
    }
  }

  return updated;
}

export function getAppointments() {
  let list = readStorage(APPOINTMENTS_KEY);
  if (!list) {
    list = [...demoAppointments];
    writeStorage(APPOINTMENTS_KEY, list);
  }
  // Dynamically reflect latest patient profile fields on appointments
  const patients = readStorage(PATIENTS_KEY) || SEED_PATIENTS;
  return list.map((apt) => {
    const p = patients.find(
      (pat) =>
        pat.id === apt.patientId ||
        (apt.patientEmail && pat.email && pat.email.toLowerCase() === apt.patientEmail.toLowerCase())
    );
    if (p) {
      return {
        ...apt,
        patientName: p.name || apt.patientName,
        patientPhone: p.phone || apt.patientPhone,
      };
    }
    return apt;
  });
}

export function saveAppointments(list) {
  writeStorage(APPOINTMENTS_KEY, list);
  return list;
}

export function addAppointment(appointment) {
  const current = getAppointments();
  const updated = [appointment, ...current];
  return saveAppointments(updated);
}

export function updateAppointmentStatus(id, status) {
  const updated = getAppointments().map((a) => (a.id === id ? { ...a, status } : a));
  return saveAppointments(updated);
}

export function matchesDoctorAppointment(apt, doctor) {
  if (!apt || !doctor) return false;
  if (apt.doctorId && doctor.id && apt.doctorId === doctor.id) return true;
  if (apt.doctorEmail && doctor.email && apt.doctorEmail.toLowerCase() === doctor.email.toLowerCase()) return true;
  if (apt.doctorName && doctor.name && apt.doctorName.toLowerCase().trim() === doctor.name.toLowerCase().trim()) return true;
  return false;
}

export function upsertAppointmentStatus(appointmentOrId, status) {
  const id = typeof appointmentOrId === 'string' ? appointmentOrId : appointmentOrId.id;
  const current = getAppointments();
  const exists = current.some((a) => a.id === id);
  const updated = exists
    ? current.map((a) => (a.id === id ? { ...a, status } : a))
    : typeof appointmentOrId === 'object'
    ? [{ ...appointmentOrId, status }, ...current]
    : current;
  return saveAppointments(updated);
}

/**
 * Get doctor with their hospital info merged
 */
export function getDoctorWithHospital(doctorId, { includeUnverified = false } = {}) {
  const doctors = getDoctors();
  const hospitals = getHospitals();
  const doctor = doctors.find((d) => d.id === doctorId);
  if (!doctor) return null;
  if (!includeUnverified && !doctor.verified) return null;
  const hospital = hospitals.find((h) => h.id === doctor.hospitalId);
  return { ...doctor, hospital };
}

/**
 * Resolve the currently logged-in doctor's profile from AuthContext user
 */
export function resolveDoctorProfile(user) {
  const doctors = getDoctors();
  if (!user) return doctors[0];
  const matched = doctors.find(
    (d) =>
      d.id === user.id ||
      (user.doctorId && d.id === user.doctorId) ||
      (user.email && d.email && d.email.toLowerCase() === user.email.toLowerCase())
  );
  if (matched) return { ...matched, ...user, id: matched.id };
  return {
    id: user.id || 'doctor-custom',
    name: user.name || 'Doctor',
    email: user.email || '',
    phone: user.phone || '',
    specialty: user.specialty || 'general',
    qualifications: user.qualifications || 'MBBS',
    licenseNumber: user.licenseNumber || '',
    experience: user.experience ?? 0,
    hospitalId: user.hospitalId || 'h1',
    consultationFee: user.consultationFee ?? 500,
    bio: user.bio || 'Specialist doctor on MediConnect.',
    verified: user.verified ?? false,
    rating: user.rating ?? 4.8,
    consultationModes: user.consultationModes || ['in-person', 'online'],
    languages: user.languages || ['English', 'Hindi'],
  };
}

/**
 * Search doctors by query with live store, alias support, and optional distance calculation
 */
export function searchDoctors(query, filters = {}) {
  const doctors = filters.includeUnverified ? getDoctors() : getApprovedDoctors();
  const hospitals = getHospitals();
  const specs = getSpecialties();

  let results = doctors.map((doc) => {
    const hospital = hospitals.find((h) => h.id === doc.hospitalId);
    let distance = null;
    if (filters.userLocation && hospital?.lat != null && hospital?.lng != null) {
      distance = calculateDistance(
        filters.userLocation.lat,
        filters.userLocation.lng,
        hospital.lat,
        hospital.lng
      );
    }
    return {
      ...doc,
      hospital,
      distance,
    };
  });

  if (query) {
    const q = query.toLowerCase().trim();
    const qNormCity = normalizeCityName(q).toLowerCase();
    const qDist = (resolveKarnatakaDistrict(q) || '').toLowerCase();
    results = results.filter((doc) => {
      const hospCity = (doc.hospital?.city || '').toLowerCase();
      const hospDistrict = (doc.hospital?.district || '').toLowerCase();
      const hospCityNorm = normalizeCityName(doc.hospital?.city || '').toLowerCase();
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        (doc.qualifications || '').toLowerCase().includes(q) ||
        (specs.find((s) => s.id === doc.specialty)?.name || '').toLowerCase().includes(q) ||
        (doc.hospital?.name || '').toLowerCase().includes(q) ||
        (doc.hospital?.address || '').toLowerCase().includes(q) ||
        hospCity.includes(q) ||
        hospDistrict.includes(q) ||
        (qDist && hospDistrict === qDist) ||
        hospCityNorm.includes(qNormCity) ||
        (doc.hospital?.pincode || '').includes(q)
      );
    });
  }

  if (filters.specialty) {
    results = results.filter((doc) => doc.specialty === filters.specialty);
  }

  if (filters.city) {
    const filterNorm = normalizeCityName(filters.city).toLowerCase();
    const filterRaw = filters.city.toLowerCase().trim();
    const filterDist = (resolveKarnatakaDistrict(filters.city) || '').toLowerCase();
    results = results.filter((doc) => {
      const hospCity = (doc.hospital?.city || '').toLowerCase();
      const hospDistrict = (doc.hospital?.district || '').toLowerCase();
      const hospCityNorm = normalizeCityName(doc.hospital?.city || '').toLowerCase();
      return (
        hospCity.includes(filterRaw) ||
        hospDistrict === filterRaw ||
        (filterDist && hospDistrict === filterDist) ||
        hospCityNorm === filterNorm ||
        hospCityNorm.includes(filterNorm)
      );
    });
  }

  if (filters.maxFee) {
    results = results.filter((doc) => doc.consultationFee <= filters.maxFee);
  }

  if (filters.consultationMode) {
    results = results.filter((doc) =>
      doc.consultationModes.includes(filters.consultationMode)
    );
  }

  if (filters.verifiedOnly) {
    results = results.filter((doc) => doc.verified);
  }

  // Sort
  if (filters.sortBy === 'distance') {
    results.sort((a, b) => (a.distance ?? 99999) - (b.distance ?? 99999));
  } else if (filters.sortBy === 'fee-low') {
    results.sort((a, b) => a.consultationFee - b.consultationFee);
  } else if (filters.sortBy === 'fee-high') {
    results.sort((a, b) => b.consultationFee - a.consultationFee);
  } else if (filters.sortBy === 'experience') {
    results.sort((a, b) => b.experience - a.experience);
  } else if (filters.sortBy === 'rating') {
    results.sort((a, b) => b.rating - a.rating);
  }

  return results;
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export const demoAppointments = [
  {
    id: 'apt-001',
    patientId: 'patient-demo',
    patientName: 'Demo Patient',
    doctorId: 'd1',
    doctorName: 'Dr. Ananya Sharma',
    specialty: 'Cardiologist',
    hospitalName: 'City Care Hospital',
    hospitalAddress: '45, MG Road, Dharwad',
    date: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    time: '10:00',
    consultationMode: 'in-person',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'apt-002',
    patientId: 'patient-demo',
    patientName: 'Demo Patient',
    doctorId: 'd5',
    doctorName: 'Dr. Meena Iyer',
    specialty: 'Pediatrician',
    hospitalName: 'LifeLine Medical Centre',
    hospitalAddress: '12, Station Road, Hubli',
    date: new Date(Date.now() - 5 * 86400000).toISOString().split('T')[0],
    time: '14:30',
    consultationMode: 'online',
    status: 'completed',
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
];

export const demoConversations = [
  {
    id: 'conv-001',
    doctorId: 'd1',
    doctorName: 'Dr. Ananya Sharma',
    specialty: 'Cardiologist',
    lastMessage: 'Please bring your previous ECG reports.',
    lastMessageTime: new Date(Date.now() - 3600000).toISOString(),
    unread: 1,
  },
];

export const demoMessages = {
  'conv-001': [
    { id: 'm1', senderId: 'patient-demo', text: 'Hello Doctor, I wanted to ask about my upcoming appointment.', timestamp: new Date(Date.now() - 7200000).toISOString() },
    { id: 'm2', senderId: 'd1', text: 'Hello! Yes, how can I help you?', timestamp: new Date(Date.now() - 5400000).toISOString() },
    { id: 'm3', senderId: 'patient-demo', text: 'Should I bring any reports?', timestamp: new Date(Date.now() - 3700000).toISOString() },
    { id: 'm4', senderId: 'd1', text: 'Please bring your previous ECG reports.', timestamp: new Date(Date.now() - 3600000).toISOString() },
  ],
};

