import Report from '../models/Report.js';
import Conversation from '../models/Conversation.js';

export async function generateReport(req, res, next) {
  try {
    const { conversationId } = req.body;
    const convo = await Conversation.findOne({ _id: conversationId, userId: req.user.id });
    if (!convo) return res.status(404).json({ message: 'Conversation not found' });

    // TODO: call analytics service to derive recommendations
    const report = await Report.create({
      userId: req.user.id,
      conversationId: convo._id,
      summary: 'Report generated from conversation.',
      recommendations: [],
    });
    res.status(201).json(report);
  } catch (err) { next(err); }
}

export async function getReport(req, res, next) {
  try {
    const report = await Report.findOne({ _id: req.params.id, userId: req.user.id });
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json(report);
  } catch (err) { next(err); }
}

export async function getUserReports(req, res, next) {
  try {
    const reports = await Report.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) { next(err); }
}

export async function deleteReport(req, res, next) {
  try {
    await Report.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Report deleted' });
  } catch (err) { next(err); }
}
