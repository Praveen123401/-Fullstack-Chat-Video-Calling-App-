import mongoose from "mongoose";

const metricSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, required: true },
    voiceSeconds: { type: Number, default: 0 },
    voiceSessions: { type: Number, default: 0 },
    videoSessions: { type: Number, default: 0 },
    imageAnalyses: { type: Number, default: 0 },
    translateRuns: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Metric = mongoose.model("Metric", metricSchema);
export default Metric;
