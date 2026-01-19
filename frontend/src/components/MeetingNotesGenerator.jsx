import { useState } from "react";
import { FileText, Wand2 } from "lucide-react";
import { axiosInstance } from "../lib/axios";

export default function MeetingNotesGenerator() {
  const [input, setInput] = useState("");
  const [notes, setNotes] = useState("");
  const [actions, setActions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = async () => {
    if (!input) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await axiosInstance.post("/notes/summarize", { text: input });
      setNotes(data.summary || "");
      setActions(data.actionItems || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to summarize");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Meeting Notes (auto)</h3>
      <textarea
        className="textarea textarea-bordered w-full"
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste transcript or notes"
      />
      <button className="btn btn-sm btn-primary gap-2 w-full" onClick={generate} disabled={loading}>
        <Wand2 size={16} /> {loading ? "Generating..." : "Generate"}
      </button>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {notes && (
        <div className="space-y-2">
          <pre className="p-3 border rounded bg-gray-50 text-sm whitespace-pre-wrap">{notes}</pre>
          {actions.length > 0 && (
            <div className="p-3 border rounded bg-gray-50 text-sm">
              <div className="font-semibold mb-1">Action items</div>
              <ul className="list-disc ml-4 space-y-1">
                {actions.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
