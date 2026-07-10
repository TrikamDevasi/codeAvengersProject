import Conversation from '../models/Conversation.js';
import { chat } from '../services/ollamaService.js';

export async function createConversation(req, res, next) {
  try {
    const convo = await Conversation.create({ userId: req.user.id });
    res.status(201).json(convo);
  } catch (err) { next(err); }
}

export async function sendMessage(req, res, next) {
  try {
    const { id } = req.params;
    const { message } = req.body;
    const convo = await Conversation.findOne({ _id: id, userId: req.user.id });
    if (!convo) return res.status(404).json({ message: 'Conversation not found' });

    convo.messages.push({ role: 'user', content: message });
    const history = convo.messages.map((m) => ({ role: m.role, content: m.content }));
    const reply = await chat(history);

    convo.messages.push({ role: 'assistant', content: reply });
    await convo.save();
    res.json({ reply, conversationId: convo._id });
  } catch (err) { next(err); }
}

export async function getMessages(req, res, next) {
  try {
    const convo = await Conversation.findOne({ _id: req.params.id, userId: req.user.id });
    if (!convo) return res.status(404).json({ message: 'Conversation not found' });
    res.json(convo.messages);
  } catch (err) { next(err); }
}

export async function deleteConversation(req, res, next) {
  try {
    await Conversation.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Conversation deleted' });
  } catch (err) { next(err); }
}
