import { useMemo, useState } from "react";
import { FileVideo, Wand2, Download, Languages } from "lucide-react";

const languages = ["en", "es", "fr", "de", "hi", "ja", "ko", "pt", "ru", "ar"];

export default function VideoAnalyzer() {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const isVideo = useMemo(() => (file?.type || "").startsWith("video"), [file]);
  const sizeLabel = useMemo(() => {
    if (!file) return "";
    const mb = file.size / 1024 / 1024;
    return `${mb.toFixed(2)} MB`;
  }, [file]);

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setUrl(URL.createObjectURL(f));
    setAnalysis(null);
  };

  const analyze = () => {
    if (!file) return;
    const lang = languages[Math.floor(Math.random() * languages.length)];
    const audioFormat = file.type.includes("audio") ? file.type.split("/")[1] : "aac";
    setAnalysis({
      dominantLanguage: lang,
      audioFormat,
      duration: "~45s (mock)",
      confidence: `${(0.72 + Math.random() * 0.2).toFixed(2)}`,
    });
  };

  const downloadAudio = () => {
    if (!file) return;
    const blob = file;
    const urlObj = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = urlObj;
    a.download = `${file.name.replace(/\.[^.]+$/, "") || "clip"}-audio-mock.mp3`;
    a.click();
    URL.revokeObjectURL(urlObj);
  };

  const downloadReport = () => {
    if (!analysis) return;
    const blob = new Blob([JSON.stringify({ file: file?.name, ...analysis }, null, 2)], { type: "application/json" });
    const urlObj = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = urlObj;
    a.download = `${file?.name || "analysis"}-report.json`;
    a.click();
    URL.revokeObjectURL(urlObj);
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Video/Audio Analyzer (mock)</h3>
      <label className="btn btn-sm btn-outline gap-2 w-full justify-center">
        <FileVideo size={16} /> Upload Video / Audio
        <input type="file" accept="video/*,audio/*" className="hidden" onChange={onFile} />
      </label>

      {url && (
        <div className="space-y-2">
          {isVideo ? (
            <video controls src={url} className="w-full rounded" />
          ) : (
            <audio controls src={url} className="w-full" />
          )}
          <div className="text-xs text-gray-400">{file?.name} • {sizeLabel} • {file?.type || "unknown"}</div>
        </div>
      )}

      <div className="flex gap-2">
        <button className="btn btn-sm btn-primary gap-2 flex-1" onClick={analyze} disabled={!file}>
          <Wand2 size={16} /> Analyze
        </button>
        <button className="btn btn-sm btn-outline gap-2" onClick={downloadAudio} disabled={!file}>
          <Download size={16} /> Audio mp3
        </button>
      </div>

      {analysis && (
        <div className="p-3 border rounded bg-gray-50 text-sm space-y-1">
          <div><strong>Dominant language:</strong> {analysis.dominantLanguage}</div>
          <div><strong>Audio format:</strong> {analysis.audioFormat}</div>
          <div><strong>Duration:</strong> {analysis.duration}</div>
          <div><strong>Confidence:</strong> {analysis.confidence}</div>
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Languages size={12} /> Mock inference. Wire real media/ASR for production.
          </div>
          <button className="btn btn-xs btn-outline w-full mt-2" onClick={downloadReport}>
            <Download size={14} /> Save report
          </button>
        </div>
      )}
    </div>
  );
}
