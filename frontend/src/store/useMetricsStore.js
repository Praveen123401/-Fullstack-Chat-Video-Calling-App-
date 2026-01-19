import { create } from "zustand";
import { persist } from "zustand/middleware";
import { axiosInstance } from "../lib/axios";

let syncTimer;

const syncNow = async (state) => {
  try {
    await axiosInstance.post("/metrics", {
      voiceSeconds: state.voiceSeconds,
      voiceSessions: state.voiceSessions,
      videoSessions: state.videoSessions,
      imageAnalyses: state.imageAnalyses,
      translateRuns: state.translateRuns,
    });
  } catch (err) {
    console.error("metrics sync failed", err?.response?.data || err.message);
  }
};

const scheduleSync = (get) => {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => syncNow(get()), 400);
};

export const useMetricsStore = create(
  persist(
    (set, get) => ({
      voiceSeconds: 0,
      voiceSessions: 0,
      videoSessions: 0,
      imageAnalyses: 0,
      translateRuns: 0,
      lastUpdated: null,

      addVoiceSession: (seconds) => {
        set((state) => ({
          voiceSeconds: state.voiceSeconds + (seconds || 0),
          voiceSessions: state.voiceSessions + 1,
          lastUpdated: Date.now(),
        }));
        scheduleSync(get);
      },
      addVideoSession: () => {
        set((state) => ({
          videoSessions: state.videoSessions + 1,
          lastUpdated: Date.now(),
        }));
        scheduleSync(get);
      },
      addImageAnalysis: () => {
        set((state) => ({
          imageAnalyses: state.imageAnalyses + 1,
          lastUpdated: Date.now(),
        }));
        scheduleSync(get);
      },
      addTranslateRun: () => {
        set((state) => ({
          translateRuns: state.translateRuns + 1,
          lastUpdated: Date.now(),
        }));
        scheduleSync(get);
      },

      seedSample: () => {
        set(() => ({
          voiceSeconds: 24 * 60 + 18,
          voiceSessions: 5,
          videoSessions: 3,
          imageAnalyses: 4,
          translateRuns: 6,
          lastUpdated: Date.now(),
        }));
        scheduleSync(get);
      },

      resetMetrics: () => {
        set(() => ({
          voiceSeconds: 0,
          voiceSessions: 0,
          videoSessions: 0,
          imageAnalyses: 0,
          translateRuns: 0,
          lastUpdated: null,
        }));
        scheduleSync(get);
      },

      loadFromServer: async () => {
        try {
          const { data } = await axiosInstance.get("/metrics");
          set(() => ({
            voiceSeconds: data.voiceSeconds || 0,
            voiceSessions: data.voiceSessions || 0,
            videoSessions: data.videoSessions || 0,
            imageAnalyses: data.imageAnalyses || 0,
            translateRuns: data.translateRuns || 0,
            lastUpdated: data.updatedAt || null,
          }));
        } catch (err) {
          console.error("metrics fetch failed", err?.response?.data || err.message);
        }
      },

      syncNow: async () => syncNow(get()),
    }),
    {
      name: "ai-usage-metrics",
    }
  )
);
