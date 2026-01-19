import { useState } from "react";
import { Mic, Wand2 } from "lucide-react";

export default function AudioTranscriber() {
  const [text, setText] = useState("");

  const mockTranscribe = () => {
    setText("This is a mock transcription. Integrate Whisper/Deepgram for real output.");
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Audio Transcriber (mock)</h3>
      <div className="p-6 rounded border bg-gray-50 flex flex-col items-center justify-center gap-3">
        <button className="btn btn-outline gap-2" onClick={mockTranscribe}>
          <Mic size={20} /> Upload / Record (mock)
        </button>
        <button className="btn btn-primary gap-2" onClick={mockTranscribe}>
          <Wand2 size={20} /> Transcribe
        </button>
      </div>
      {text && <p className="p-3 border rounded bg-gray-50 text-sm whitespace-pre-wrap">{text}</p>}
    </div>
  );
}
