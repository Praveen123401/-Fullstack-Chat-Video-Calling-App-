import { useEffect, useRef, useState } from "react";
import { Mic, Square, Download, Wand2, FileText, Trash2, Maximize2 } from "lucide-react";
import toast from "react-hot-toast";
import { useMetricsStore } from "../store/useMetricsStore";

const languages = ["en-US", "en-GB", "es-ES", "fr-FR", "de-DE", "it-IT", "pt-BR", "ja-JP", "ko-KR", "zh-CN", "hi-IN", "ru-RU", "ar-SA"];
const lyricLangs = ["en", "es", "fr", "de", "hi", "ja", "ko", "pt", "ru", "ar"];

export default function VoiceRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const [duration, setDuration] = useState(0);
  const [lang, setLang] = useState("en-US");
  const [targetLang, setTargetLang] = useState("en");
  const [lyrics, setLyrics] = useState("");
  const [translated, setTranslated] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const startedAtRef = useRef(null);
  const audioContainerRef = useRef(null);
  const { addVoiceSession } = useMetricsStore();

  useEffect(() => () => clearInterval(timerRef.current), []);

  const start = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunksRef.current = [];
    const mr = new MediaRecorder(stream);
    mediaRecorderRef.current = mr;
    mr.ondataavailable = (e) => e.data.size && chunksRef.current.push(e.data);
    mr.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      setAudioBlob(blob);
      setAudioURL(URL.createObjectURL(blob));
      stream.getTracks().forEach((t) => t.stop());
    };
    mr.start();
    setIsRecording(true);
    setDuration(0);
    startedAtRef.current = Date.now();
    timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    setLyrics("");
    setTranslated("");
  };

  const stop = () => {
    mediaRecorderRef.current?.stop();
    clearInterval(timerRef.current);
    const elapsed = startedAtRef.current ? Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000)) : duration;
    addVoiceSession(elapsed);
    setIsRecording(false);
  };

  const download = () => {
    if (!audioURL) return;
    const a = document.createElement("a");
    a.href = audioURL;
    a.download = `voice-${lang}-${Date.now()}.webm`;
    a.click();
  };

  const makeLyrics = () => {
    if (!audioBlob) return;
    setLyrics("[Mock] La la la... turning your voice into playful lyrics.");
    setTranslated(`[Mock ${targetLang}] La la la... translated lyrics variant.`);
  };

  const downloadLyrics = () => {
    if (!lyrics && !translated) return;
    const blob = new Blob([`${lyrics}\n\nTranslated (${targetLang}):\n${translated}`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lyrics-${targetLang}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const deleteAudio = () => {
    setAudioURL(null);
    setAudioBlob(null);
    setDuration(0);
    setLyrics("");
    setTranslated("");
    toast.success("Audio deleted");
  };

  const toggleFullscreenAudio = () => {
    if (!audioContainerRef.current) return;
    if (!document.fullscreenElement) {
      audioContainerRef.current.requestFullscreen().catch(() => toast.error("Cannot enter fullscreen"));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const mm = String(Math.floor(duration / 60)).padStart(2, "0");
  const ss = String(duration % 60).padStart(2, "0");

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Voice Recorder</h3>
      <div className="p-6 rounded border bg-gray-50 flex flex-col items-center justify-center">
        <div className="font-mono text-2xl mb-4 font-bold">{mm}:{ss}</div>
        {!isRecording ? (
          <button className="btn btn-primary gap-2" onClick={start}>
            <Mic size={20} /> Start
          </button>
        ) : (
          <button className="btn btn-error gap-2" onClick={stop}>
            <Square size={20} /> Stop
          </button>
        )}
      </div>
      {audioURL && (
        <div className="space-y-2">
          <div ref={audioContainerRef} className="bg-gray-100 p-4 rounded border border-gray-200">
            <audio controls src={audioURL} className="w-full" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button className="btn btn-sm btn-success gap-2 flex-1" onClick={download}>
              <Download size={16} /> Download
            </button>
            <button className="btn btn-sm btn-info gap-2" onClick={toggleFullscreenAudio}>
              <Maximize2 size={16} /> Fullscreen
            </button>
            <button className="btn btn-sm btn-error gap-2" onClick={deleteAudio}>
              <Trash2 size={16} /> Delete
            </button>
          </div>
          <div className="flex gap-2">
            <select
              className="select select-xs select-bordered flex-1"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
            >
              {lyricLangs.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
            <button className="btn btn-xs btn-primary gap-2" onClick={makeLyrics}>
              <Wand2 size={14} /> Lyrics
            </button>
          </div>
          {(lyrics || translated) && (
            <div className="space-y-2">
              <div className="p-3 border rounded bg-gray-50 text-sm whitespace-pre-wrap">
                <div className="font-semibold mb-1 flex items-center gap-2"><FileText size={14} /> Lyrics</div>
                {lyrics}
                <br />
                <strong>Translated ({targetLang}):</strong> {translated}
              </div>
              <button className="btn btn-xs btn-outline gap-2 w-full" onClick={downloadLyrics}>
                <Download size={14} /> Download text
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
