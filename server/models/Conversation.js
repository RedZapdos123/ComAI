import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
  sender: { type: String, enum: ['user', 'ai'], required: true },
  text: { type: String, required: true },
  meta: { type: Object, default: {} }
}, { _id: false });

const ConversationSchema = new mongoose.Schema({
  type: { type: String, enum: ['safetext', 'companion', 'story'], required: true },
  messages: { type: [MessageSchema], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Conversation || mongoose.model('Conversation', ConversationSchema);
