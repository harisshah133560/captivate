import mongoose from 'mongoose';

// Schema defines the structure and types of fields saved in MongoDB
const demoBookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Work Email is required'],
    trim: true,
    lowercase: true,
  },
  company: {
    type: String,
    trim: true,
    default: 'Not provided',
  },
  attendees: {
    type: String,
    default: '100-500',
  },
  status: {
    type: String,
    default: 'confirmed',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const DemoBooking = mongoose.model('DemoBooking', demoBookingSchema);
