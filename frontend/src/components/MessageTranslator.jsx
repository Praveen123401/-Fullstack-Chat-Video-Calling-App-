import { useState } from "react";
import { Languages, Wand2 } from "lucide-react";
import { useMetricsStore } from "../store/useMetricsStore";

const langs = ["en", "es", "fr", "de", "hi", "ja", "ko", "pt", "ru"];

export default function MessageTranslator() {
  const [from, setFrom] = useState("en");
  const [to, setTo] = useState("es");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const { addTranslateRun } = useMetricsStore();

  const translate = () => {
    if (!input) return;
    setOutput(`(mock ${from}->${to}) ${input}`);
    addTranslateRun();
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Translator (mock)</h3>
      <div className="flex gap-2">
        <select className="select select-bordered select-sm flex-1" value={from} onChange={(e) => setFrom(e.target.value)}>
          {langs.map((l) => <option key={l}>{l}</option>)}
        </select>
        <span className="self-center text-xs text-gray-500">→</span>
        <select className="select select-bordered select-sm flex-1" value={to} onChange={(e) => setTo(e.target.value)}>
          {langs.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>
      <textarea className="textarea textarea-bordered w-full" rows={3} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter text" />
      <button className="btn btn-sm btn-primary gap-2 w-full" onClick={translate}>
        <Languages size={16} /> Translate
      </button>
      {output && (
        <div className="p-3 border rounded bg-gray-50 text-sm whitespace-pre-wrap">
          {output}
        </div>
      )}
    </div>
  );
}
