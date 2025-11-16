import mongoose from 'mongoose';

const ChoiceSchema = new mongoose.Schema({
  id: String,
  text: String,
  consequence: String,
  nextNodeId: String
}, { _id: false });

const StoryNodeSchema = new mongoose.Schema({
  storyId: { type: String, required: true },
  nodeText: { type: String, required: true },
  choices: { type: [ChoiceSchema], default: [] },
  meta: { type: Object, default: {} },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.StoryNode || mongoose.model('StoryNode', StoryNodeSchema);
