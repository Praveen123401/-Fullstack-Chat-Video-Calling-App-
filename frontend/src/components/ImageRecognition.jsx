import { useState } from "react";
import { Image, Scan, Download } from "lucide-react";
import { useMetricsStore } from "../store/useMetricsStore";

const mockObjects = ["Person", "Laptop", "Desk", "Chair", "Plant"];
const mockLabels = ["Office", "Indoor", "Work"];

export default function ImageRecognition() {
  const [preview, setPreview] = useState(null);
  const [results, setResults] = useState(null);
  const { addImageAnalysis } = useMetricsStore();

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setResults(null);
  };

  const analyze = () => {
    setResults({
      objects: mockObjects,
      labels: mockLabels,
      text: "Sample detected text",
      confidence: 0.87,
    });
    addImageAnalysis();
  };

  const downloadImage = () => {
    if (!preview) return;
    const link = document.createElement("a");
    link.href = preview;
    link.download = `image-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Image Recognition (mock)</h3>
      <label className="btn btn-sm btn-outline gap-2 w-full justify-center">
        <Image size={16} /> Upload Image
        <input type="file" accept="image/*" className="hidden" onChange={onFile} />
      </label>
      {preview && (
        <div className="space-y-2">
          <img src={preview} alt="preview" className="rounded border" />
          <button className="btn btn-sm btn-outline gap-2 w-full" onClick={downloadImage}>
            <Download size={16} /> Download image
          </button>
        </div>
      )}
      <button className="btn btn-sm btn-primary gap-2 w-full" onClick={analyze} disabled={!preview}>
        <Scan size={16} /> Analyze
      </button>
      {results && (
        <div className="p-3 border rounded bg-gray-50 space-y-1 text-sm">
          <div><strong>Objects:</strong> {results.objects.join(", ")}</div>
          <div><strong>Labels:</strong> {results.labels.join(", ")}</div>
          <div><strong>Text:</strong> {results.text}</div>
          <div><strong>Confidence:</strong> {(results.confidence * 100).toFixed(0)}%</div>
        </div>
      )}
    </div>
  );
}
