import { useState } from "react";
import { FileSignature } from "lucide-react";

const suggestions = [
  "Thanks for the update! I'll review and get back to you soon.",
  "Let’s schedule a quick call to go over the details.",
  "Could you clarify the timeline and any blockers?",
];

export default function SmartCompose() {
  const [text, setText] = useState("");
  const pick = () => {
    const s = suggestions[Math.floor(Math.random() * suggestions.length)];
    setText(s);
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Smart Compose (mock)</h3>
      <button className="btn btn-sm btn-primary gap-2 w-full" onClick={pick}>
        <FileSignature size={16} /> Suggest
      </button>
      <textarea className="textarea textarea-bordered w-full" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
    </div>
  );
}
