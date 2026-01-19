import { useState } from "react";
import { Smile, Wand2 } from "lucide-react";

const feelings = ["positive", "neutral", "negative"];

export default function ToneAnalyzer() {
  const [input, setInput] = useState("");
  const [tone, setTone] = useState(null);

  const analyze = () => {
    if (!input) return;
    const pick = feelings[Math.floor(Math.random() * feelings.length)];
    setTone({ tone: pick, confidence: 0.7 + Math.random() * 0.2 });
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Tone Analyzer (mock)</h3>
      <textarea className="textarea textarea-bordered w-full" rows={3} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste message" />
      <button className="btn btn-sm btn-primary gap-2 w-full" onClick={analyze}>
        <Smile size={16} /> Analyze
      </button>
      {tone && (
        <div className="p-3 border rounded bg-gray-50 text-sm">
          <div><strong>Tone:</strong> {tone.tone}</div>
          <div><strong>Confidence:</strong> {(tone.confidence * 100).toFixed(0)}%</div>
          <div className="mt-2 text-xs text-gray-500">Mock result. Connect real NLP service for production.</div>
        </div>
      )}
    </div>
  );
}
