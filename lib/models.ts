import mongoose, { Schema, model, models } from 'mongoose';

// --- USER MODEL ---
const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['Volunteer', 'NGO', 'Hospital', 'Government'], 
    required: true,
    index: true 
  },
  // Role-specific fields
  skills: [{ type: String, index: true }], // For Volunteers
  department: { type: String }, // For Government
  organizationName: { type: String }, // For NGO/Hospital
  region: { type: String, index: true },
  availability: { type: String, default: 'Available', index: true },
}, { timestamps: true });

// Compound index for finding available volunteers by region and skills
UserSchema.index({ region: 1, role: 1, availability: 1 });

export const User = models.User || model('User', UserSchema);

// --- TASK MODEL ---
const TaskSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true, index: true },
  urgency: { 
    type: String, 
    enum: ['Urgent', 'Moderate', 'Normal'], 
    default: 'Normal',
    index: true 
  },
  location: { type: String, required: true, index: true },
  status: { 
    type: String, 
    enum: ['Open', 'Assigned', 'In-Progress', 'Completed'], 
    default: 'Open',
    index: true 
  },
  creator: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User', index: true },
  matchScore: { type: Number }, // Computed score for the match
}, { timestamps: true });

// Compound index for dashboard queries
TaskSchema.index({ location: 1, status: 1, urgency: 1 });

export const Task = models.Task || model('Task', TaskSchema);

// --- ASSIGNMENT MODEL ---
const AssignmentSchema = new Schema({
  task: { type: Schema.Types.ObjectId, ref: 'Task', required: true, index: true },
  volunteer: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  status: { type: String, enum: ['Pending', 'Accepted', 'Declined'], default: 'Pending' },
}, { timestamps: true });

export const Assignment = models.Assignment || model('Assignment', AssignmentSchema);

// --- FEEDBACK MODEL ---
const FeedbackSchema = new Schema({
  task: { type: Schema.Types.ObjectId, ref: 'Task', required: true, index: true },
  from: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  to: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String },
}, { timestamps: true });

export const Feedback = models.Feedback || model('Feedback', FeedbackSchema);

// --- NOTIFICATION MODEL ---
const NotificationSchema = new Schema({
  recipient: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  message: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['Emergency', 'Task', 'System', 'Match'], 
    default: 'System',
    index: true 
  },
  isRead: { type: Boolean, default: false, index: true },
}, { timestamps: true });

export const Notification = models.Notification || model('Notification', NotificationSchema);
