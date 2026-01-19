import { useEffect } from "react";
import UsageDashboard from "../components/UsageDashboard";
import { useMetricsStore } from "../store/useMetricsStore";
import { Clock3, Mic, Video, Image as ImageIcon, Languages } from "lucide-react";
import "../styles/dashboard.css";

export default function UsageDashboardPage() {
  const {
    voiceSeconds,
    voiceSessions,
    videoSessions,
    imageAnalyses,
    translateRuns,
    lastUpdated,
    seedSample,
    resetMetrics,
    loadFromServer,
    syncNow,
  } = useMetricsStore();
  const totalActions = voiceSessions + videoSessions + imageAnalyses + translateRuns;

  useEffect(() => {
    loadFromServer();
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const segments = [
    { label: "Voice", value: voiceSessions, color: "#22d3ee" },
    { label: "Video", value: videoSessions, color: "#60a5fa" },
    { label: "Image", value: imageAnalyses, color: "#f59e0b" },
    { label: "Translate", value: translateRuns, color: "#a855f7" },
  ];
  const totalSegments = segments.reduce((s, seg) => s + seg.value, 0);

  let gradient = "radial-gradient(circle at center, #0b1220 45%, transparent 46%), conic-gradient(#1f2937 0, #1f2937 100%)";
  if (totalSegments > 0) {
    let acc = 0;
    const parts = segments.map((seg) => {
      const start = (acc / totalSegments) * 100;
      acc += seg.value;
      const end = (acc / totalSegments) * 100;
      return `${seg.color} ${start}% ${end}%`;
    });
    gradient = `radial-gradient(circle at center, #0b1220 45%, transparent 46%), conic-gradient(${parts.join(", ")})`;
  }

  return (
    <div className="ai-page">
      <div className="ai-hero">
        <div className="space-y-2">
          <p className="ai-kicker">AI USAGE</p>
          <h1 className="ai-title">Usage Dashboard</h1>
          <p className="ai-subtitle">Counters now sync to the backend per user. Seed data for demo, or reset to start fresh.</p>
          <div className="flex flex-wrap gap-2">
            <button className="ai-btn" type="button" onClick={seedSample}>Seed sample data</button>
            <button className="ai-btn" type="button" onClick={resetMetrics}>Reset</button>
            <button className="ai-btn" type="button" onClick={syncNow}>Sync now</button>
          </div>
          {lastUpdated && (
            <p className="text-xs text-gray-400">Last updated: {new Date(lastUpdated).toLocaleTimeString()}</p>
          )}
        </div>
        <div className="ai-hero-pill">Tracks voice time, sessions, and tool runs.</div>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mt-6">
        <div className="ai-card accent-metrics md:col-span-2">
          <UsageDashboard />
        </div>

        <div className="ai-card accent-voice space-y-3">
          <h3 className="font-semibold flex items-center gap-2"><Clock3 size={16} /> Quick stats</h3>
          <StatRow icon={<Mic size={14} />} label="Voice sessions" value={voiceSessions} />
          <StatRow icon={<Video size={14} />} label="Video sessions" value={videoSessions} />
          <StatRow icon={<ImageIcon size={14} />} label="Image analyses" value={imageAnalyses} />
          <StatRow icon={<Languages size={14} />} label="Translations" value={translateRuns} />
          <div className="text-sm text-gray-400">Total actions: {totalActions}</div>
        </div>
      </div>

      <div className="ai-card accent-analyzer mt-4">
        <h3 className="font-semibold mb-2 flex items-center gap-2"><PieDot /> Breakdown by tool</h3>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="ai-pie" style={{ background: gradient }} aria-label="Usage breakdown pie" />
          <div className="space-y-2 text-sm">
            {segments.map((seg) => (
              <div key={seg.label} className="flex items-center gap-2 text-gray-200">
                <span className="inline-block size-3 rounded-full" style={{ background: seg.color }} />
                <span className="w-20">{seg.label}</span>
                <span className="font-semibold">{seg.value}</span>
              </div>
            ))}
            {totalSegments === 0 && <p className="text-xs text-gray-400">No usage yet. Try seeding sample data.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between text-sm border-b border-white/5 pb-2 last:border-b-0">
      <span className="flex items-center gap-2 text-gray-300">{icon}{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function PieDot() {
  return (
    <span
      className="inline-block size-3 rounded-full"
      style={{ background: "conic-gradient(#22d3ee 0 25%, #60a5fa 25% 50%, #f59e0b 50% 75%, #a855f7 75% 100%)" }}
      aria-hidden
    />
  );
}
