import { useEffect, useRef, useState } from "react";
import { Monitor, Square, Download, Maximize2, Play, Pause, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useMetricsStore } from "../store/useMetricsStore";

const qualityOptions = {
  "480p": { label: "480p", bitrate: 2500 },
  "720p": { label: "720p", bitrate: 5000 },
  "1080p": { label: "1080p", bitrate: 8000 },
  "1440p": { label: "1440p", bitrate: 12000 },
  "4K": { label: "4K", bitrate: 20000 },
};

export default function ScreenRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [videoURL, setVideoURL] = useState(null);
  const [quality, setQuality] = useState("1080p");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const { addVideoSession } = useMetricsStore();

  useEffect(() => () => mediaRecorderRef.current?.stream?.getTracks().forEach((t) => t.stop()), []);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      const mr = new MediaRecorder(stream, { videoBitsPerSecond: qualityOptions[quality].bitrate * 1000 });
      chunksRef.current = [];
      mediaRecorderRef.current = mr;
      mr.ondataavailable = (e) => e.data.size && chunksRef.current.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        setVideoURL(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mr.start();
      setIsRecording(true);
    } catch (err) {
      toast.error("Screen capture failed or was cancelled.");
    }
  };

  const stop = () => {
    mediaRecorderRef.current?.stop();
    addVideoSession();
    setIsRecording(false);
  };

  const download = () => {
    if (!videoURL) return;
    const a = document.createElement("a");
    a.href = videoURL;
    a.download = `screen-${quality}-${Date.now()}.webm`;
    a.click();
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => videoRef.current?.requestFullscreen());
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const deleteVideo = () => {
    setVideoURL(null);
    setIsPlaying(false);
    toast.success("Recording deleted");
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="font-semibold">Screen Recorder</h3>
        <div className="flex gap-1 flex-wrap">
          {Object.entries(qualityOptions).map(([id, q]) => (
            <button
              key={id}
              className={`btn btn-xs ${quality === id ? "btn-primary" : "btn-outline btn-ghost"}`}
              onClick={() => setQuality(id)}
              disabled={isRecording}
            >
              {q.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 rounded border bg-gray-50 flex flex-col items-center justify-center">
        <div className="text-sm text-gray-600 mb-4">Source: Screen / Window</div>
        {!isRecording ? (
          <button className="btn btn-primary gap-2" onClick={start}>
            <Monitor size={20} /> Start Recording
          </button>
        ) : (
          <button className="btn btn-error gap-2" onClick={stop}>
            <Square size={20} /> Stop Recording
          </button>
        )}
      </div>

      {videoURL && (
        <div className="space-y-2">
          <div ref={containerRef} className="relative group bg-black rounded overflow-hidden">
            <video
              ref={videoRef}
              src={videoURL}
              className="w-full rounded cursor-pointer"
              onClick={toggleFullscreen}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="bg-black/50 rounded-full p-4 backdrop-blur-sm">
                <Maximize2 size={32} className="text-white" />
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-sm btn-outline gap-2 flex-1" onClick={togglePlay}>
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button className="btn btn-sm btn-primary gap-2 flex-1" onClick={toggleFullscreen}>
              <Maximize2 size={16} /> Fullscreen
            </button>
            <button className="btn btn-sm btn-success gap-2 flex-1" onClick={download}>
              <Download size={16} /> Download
            </button>
            <button className="btn btn-sm btn-error gap-2" onClick={deleteVideo}>
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
