import { useEffect, useState } from "react";
import { Captions, Play, Square } from "lucide-react";

const mockLines = [
  "Welcome everyone to the meeting.",
  "Let's review the agenda items.",
  "We'll follow up with action items soon.",
];

export default function LiveCaptions() {
  const [running, setRunning] = useState(false);
  const [lines, setLines] = useState([]);

  useEffect(() => {
    if (!running) return;
    let idx = 0;
    const id = setInterval(() => {
      setLines((prev) => [...prev, mockLines[idx % mockLines.length]]);
      idx += 1;
    }, 1500);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Live Captions (mock)</h3>
      <div className="flex gap-2">
        {!running ? (
          <button className="btn btn-sm btn-primary gap-2 flex-1" onClick={() => { setLines([]); setRunning(true); }}>
            <Play size={16} /> Start
          </button>
        ) : (
          <button className="btn btn-sm btn-error gap-2 flex-1" onClick={() => setRunning(false)}>
            <Square size={16} /> Stop
          </button>
        )}
      </div>
      <div className="p-3 border rounded bg-gray-50 text-sm h-32 overflow-auto space-y-1">
        {lines.map((l, i) => (
          <div key={`${l}-${i}`}>{l}</div>
        ))}
        {!lines.length && <div className="text-xs text-gray-400">No captions yet.</div>}
      </div>
    </div>
  );
}
