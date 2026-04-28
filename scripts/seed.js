const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Minimal Schemas for seeding
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  region: String,
  skills: [String],
  organizationName: String,
  availability: { type: String, default: 'Available' }
});

const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  urgency: String,
  location: String,
  status: String,
  creator: mongoose.Schema.Types.ObjectId,
});

async function seed() {
  const MONGODB_URI = 'mongodb://localhost:27017/smart-resource-system';
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGODB_URI);

  // Clear existing data
  await mongoose.connection.db.dropDatabase();
  console.log('Database cleared.');

  const hashedPassword = await bcrypt.hash('password123', 12);

  // 1. Create Users
  const hospital = await mongoose.model('User', UserSchema).create({
    name: 'City General Hospital',
    email: 'hospital@demo.com',
    password: hashedPassword,
    role: 'Hospital',
    region: 'North District',
    organizationName: 'City General'
  });

  const ngo = await mongoose.model('User', UserSchema).create({
    name: 'Green Earth Foundation',
    email: 'ngo@demo.com',
    password: hashedPassword,
    role: 'NGO',
    region: 'South District',
    organizationName: 'Green Earth'
  });

  const volunteer = await mongoose.model('User', UserSchema).create({
    name: 'Alex Johnson',
    email: 'volunteer@demo.com',
    password: hashedPassword,
    role: 'Volunteer',
    region: 'North District',
    skills: ['Medical', 'Logistics']
  });

  const gov = await mongoose.model('User', UserSchema).create({
    name: 'District Commissioner',
    email: 'gov@demo.com',
    password: hashedPassword,
    role: 'Government',
    region: 'Global',
    department: 'Emergency Response'
  });

  console.log('Users created.');

  // 2. Create Tasks
  await mongoose.model('Task', TaskSchema).create([
    {
      title: 'Blood Donation Drive',
      description: 'Urgent need for O+ blood units for emergency surgery.',
      category: 'Medical',
      urgency: 'Urgent',
      location: 'North District',
      status: 'Open',
      creator: hospital._id
    },
    {
      title: 'Food Distribution',
      description: 'Coordinating food supply for displaced families.',
      category: 'Logistics',
      urgency: 'Normal',
      location: 'South District',
      status: 'Open',
      creator: ngo._id
    },
    {
      title: 'Oxygen Supply Logistics',
      description: 'Transporting oxygen cylinders to satellite clinics.',
      category: 'Medical',
      urgency: 'Moderate',
      location: 'North District',
      status: 'Open',
      creator: hospital._id
    }
  ]);

  console.log('Tasks created.');
  console.log('Seeding complete! Use password123 for all demo accounts.');
  process.exit();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
