import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name:         { type: String, required: true, trim: true },
    email:        { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String },
    provider:     { type: String, enum: ['local', 'google'], default: 'local' },
    providerId:   { type: String },
    riskProfile:  { type: String, enum: ['conservative', 'moderate', 'aggressive'] },
    investmentHorizon: { type: String, enum: ['short', 'medium', 'long'] },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
