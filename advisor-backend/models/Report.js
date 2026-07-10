import mongoose from 'mongoose';

const fundRecommendationSchema = new mongoose.Schema({
  name:          String,
  category:      String,
  cagr:          Number,
  minInvestment: Number,
  amcName:       String,
  schemeCode:    String,
});

const reportSchema = new mongoose.Schema(
  {
    userId:          { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    conversationId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true },
    summary:         { type: String },
    riskProfile:     { type: String },
    investmentHorizon: { type: String },
    recommendations: [fundRecommendationSchema],
    analyticsData:   { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default mongoose.model('Report', reportSchema);
