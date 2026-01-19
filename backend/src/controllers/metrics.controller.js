import Metric from "../models/Metric.js";

export const getMetrics = async (req, res) => {
  try {
    const existing = await Metric.findOne({ user: req.user._id });
    if (!existing) {
      return res.json({
        voiceSeconds: 0,
        voiceSessions: 0,
        videoSessions: 0,
        imageAnalyses: 0,
        translateRuns: 0,
        updatedAt: null,
      });
    }
    res.json({
      voiceSeconds: existing.voiceSeconds,
      voiceSessions: existing.voiceSessions,
      videoSessions: existing.videoSessions,
      imageAnalyses: existing.imageAnalyses,
      translateRuns: existing.translateRuns,
      updatedAt: existing.updatedAt,
    });
  } catch (err) {
    console.error("getMetrics error", err);
    res.status(500).json({ message: "Failed to fetch metrics" });
  }
};

export const upsertMetrics = async (req, res) => {
  try {
    const { voiceSeconds, voiceSessions, videoSessions, imageAnalyses, translateRuns } = req.body;
    const doc = await Metric.findOneAndUpdate(
      { user: req.user._id },
      {
        voiceSeconds: voiceSeconds ?? 0,
        voiceSessions: voiceSessions ?? 0,
        videoSessions: videoSessions ?? 0,
        imageAnalyses: imageAnalyses ?? 0,
        translateRuns: translateRuns ?? 0,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json({
      voiceSeconds: doc.voiceSeconds,
      voiceSessions: doc.voiceSessions,
      videoSessions: doc.videoSessions,
      imageAnalyses: doc.imageAnalyses,
      translateRuns: doc.translateRuns,
      updatedAt: doc.updatedAt,
    });
  } catch (err) {
    console.error("upsertMetrics error", err);
    res.status(500).json({ message: "Failed to save metrics" });
  }
};
