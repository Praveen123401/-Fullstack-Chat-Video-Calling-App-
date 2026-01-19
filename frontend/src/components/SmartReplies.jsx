import { useState } from "react";
import { MessageCircle } from "lucide-react";

const replies = [
  "Sounds good to me!",
  "Let me check and get back to you.",
  "Can we move this to tomorrow?",
  "Thanks for sharing!",
];

export default function SmartReplies() {
  const [selected, setSelected] = useState(null);
  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Smart Replies (mock)</h3>
      <div className="grid grid-cols-1 gap-2">
        {replies.map((r) => (
          <button
            key={r}
            className={`btn btn-sm justify-start gap-2 ${selected === r ? "btn-primary" : "btn-outline"}`}
            onClick={() => setSelected(r)}
          >
            <MessageCircle size={16} /> {r}
          </button>
        ))}
      </div>
      {selected && <div className="text-xs text-gray-500">Selected reply: {selected}</div>}
    </div>
  );
}
