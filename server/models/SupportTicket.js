import mongoose from 'mongoose';

const supportTicketSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
  },
  category: {
    type: String,
    default: 'General Support',
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
  },
  status: {
    type: String,
    default: 'open', // open, in-review, resolved
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const SupportTicket = mongoose.model('SupportTicket', supportTicketSchema);
