import { Clock3, Mic, Video, Image as ImageIcon, Languages } from "lucide-react";
import { useMemo } from "react";
import { useMetricsStore } from "../store/useMetricsStore";
import "../styles/dashboard.css";

const minutesLabel = (seconds) => `${Math.floor(seconds / 60)}m ${seconds % 60}s`;

export default function UsageDashboard() {
  const { voiceSeconds, voiceSessions, videoSessions, imageAnalyses, translateRuns } = useMetricsStore();

  const voiceMinutes = useMemo(() => voiceSeconds / 60, [voiceSeconds]);
  const quota = 60; // mock 60 minute ring target
  const pct = Math.min(100, Math.round((voiceMinutes / quota) * 100));

  return (
    <div className="space-y-4">
      <div className="ai-usage-ring">
        <div
          className="ai-usage-ring__circle"
          style={{
            background: `conic-gradient(#22d3ee ${pct}%, rgba(255,255,255,0.12) ${pct}% 100%)`,
          }}
        >
          <div className="ai-usage-ring__center">
            <div className="text-xs text-gray-400">Voice time</div>
            <div className="text-2xl font-semibold">{voiceMinutes.toFixed(1)}m</div>
            <div className="text-[11px] text-gray-500">of {quota}m mock quota</div>
          </div>
        </div>
        <div className="text-xs text-gray-400 flex items-center gap-2">
          <Clock3 size={14} /> Tracks how long you recorded voice this session (local only).
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <Metric icon={<Mic size={14} />} label="Voice sessions" value={voiceSessions} />
        <Metric icon={<Video size={14} />} label="Video sessions" value={videoSessions} />
        <Metric icon={<ImageIcon size={14} />} label="Image analyses" value={imageAnalyses} />
        <Metric icon={<Languages size={14} />} label="Translations" value={translateRuns} />
      </div>

      <div className="text-xs text-gray-500">
        All metrics are local mock counters — refresh to reset. Wire these to your backend or analytics provider for persistence.
      </div>
    </div>
  );
}

function Metric({ icon, label, value }) {
  return (
    <div className="ai-metric-tile">
      <div className="flex items-center gap-2 text-gray-300">
        {icon}
        <span>{label}</span>
      </div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}
