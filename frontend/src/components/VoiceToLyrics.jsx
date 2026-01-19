import { useEffect, useRef, useState } from "react";
import { Mic, Download, Trash2, Play, Pause } from "lucide-react";
import toast from "react-hot-toast";

export default function VoiceToLyrics() {
  const [isRecording, setIsRecording] = useState(false);
  const [lyrics, setLyrics] = useState("");
  const [audioURL, setAudioURL] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const audioRef = useRef(null);

  useEffect(() => () => {
    mediaRecorderRef.current?.stream?.getTracks().forEach((t) => t.stop());
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mediaRecorderRef.current = mr;

      mr.ondataavailable = (e) => e.data.size && chunksRef.current.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/wav" });
        setAudioURL(URL.createObjectURL(blob));
        generateMockLyrics();
        stream.getTracks().forEach((t) => t.stop());
      };

      mr.start();
      setIsRecording(true);
    } catch (err) {
      toast.error("Microphone access denied");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const generateMockLyrics = () => {
    const mockLyrics = [
      "🎵 I hear your voice calling out",
      "📢 Speaking words of hope and doubt",
      "💫 In the silence of the night",
      "🌟 Everything feels just right",
      "🎶 Echoing through my soul",
      "❤️ Making my heart whole",
      "🎵 Your melody, so clear",
      "👂 Only I can hear",
      "✨ In this moment, we're alive",
      "🎪 Where our dreams can thrive"
    ];
    
    const randomLyrics = mockLyrics
      .sort(() => Math.random() - 0.5)
      .slice(0, 6)
      .join("\n");
    
    setLyrics(randomLyrics);
    toast.success("Lyrics generated! (Mock demo)");
  };

  const downloadLyrics = () => {
    if (!lyrics) return;
    const blob = new Blob([lyrics], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `lyrics-${Date.now()}.txt`;
    link.click();
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const clearAll = () => {
    setAudioURL(null);
    setLyrics("");
    setIsPlaying(false);
    toast.success("Cleared");
  };

  return (
    <div className="space-y-4">
      <div className="p-4 bg-base-200 rounded-lg">
        {!isRecording ? (
          <button
            onClick={startRecording}
            className="btn btn-primary gap-2 w-full"
          >
            <Mic size={20} /> Start Recording
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="btn btn-error gap-2 w-full animate-pulse"
          >
            <Mic size={20} /> Stop Recording
          </button>
        )}
      </div>

      {audioURL && (
        <div className="p-4 bg-base-200 rounded-lg space-y-3">
          <div className="flex gap-2">
            <button
              onClick={togglePlay}
              className="btn btn-sm btn-outline gap-2 flex-1"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              onClick={downloadLyrics}
              className="btn btn-sm btn-success gap-2 flex-1"
              disabled={!lyrics}
            >
              <Download size={16} /> Download
            </button>
            <button
              onClick={clearAll}
              className="btn btn-sm btn-error gap-2"
            >
              <Trash2 size={16} />
            </button>
          </div>
          <audio ref={audioRef} src={audioURL} />
        </div>
      )}

      {lyrics && (
        <div className="p-4 bg-base-200 rounded-lg">
          <p className="text-sm font-semibold mb-2 text-primary">Generated Lyrics:</p>
          <div className="bg-base-100 p-3 rounded text-sm leading-relaxed whitespace-pre-wrap">
            {lyrics}
          </div>
        </div>
      )}
    </div>
  );
}
