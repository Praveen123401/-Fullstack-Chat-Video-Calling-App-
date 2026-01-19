import { useEffect, useRef, useState } from "react";
import { Video, Square, Download, Play, Pause, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useMetricsStore } from "../store/useMetricsStore";

const qualityOptions = {
  "480p": { label: "480p", bitrate: 2500 },
  "720p": { label: "720p", bitrate: 5000 },
  "1440p": { label: "1440p", bitrate: 12000 },
};

export default function VideoRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [videoURL, setVideoURL] = useState(null);
  const [quality, setQuality] = useState("1440p");
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const videoRef = useRef(null);
  const liveRef = useRef(null);
  const { addVideoSession } = useMetricsStore();

  useEffect(() => () => {
    mediaRecorderRef.current?.stream?.getTracks().forEach((t) => t.stop());
    liveRef.current && (liveRef.current.srcObject = null);
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1920 }, height: { ideal: 1080 }, facingMode: "user" },
        audio: true,
      });
      const mr = new MediaRecorder(stream, { videoBitsPerSecond: qualityOptions[quality].bitrate * 1000 });
      chunksRef.current = [];
      mediaRecorderRef.current = mr;
      if (liveRef.current) {
        liveRef.current.srcObject = stream;
        liveRef.current.muted = true;
        liveRef.current.play().catch(() => {});
      }
      mr.ondataavailable = (e) => e.data.size && chunksRef.current.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        setVideoURL(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
        if (liveRef.current) {
          liveRef.current.srcObject = null;
        }
      };
      mr.start();
      setIsRecording(true);
    } catch (err) {
      toast.error("Camera access failed");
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
    a.download = `video-${quality}-${Date.now()}.webm`;
    a.click();
  };

  const deleteVideo = () => {
    setVideoURL(null);
    setIsPlaying(false);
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
      {/* Quality Options */}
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

      {/* Recording Control */}
      <div className="flex gap-2">
        {!isRecording ? (
          <button className="btn btn-primary gap-2 flex-1" onClick={startCamera}>
            <Video size={20} /> Start Recording
          </button>
        ) : (
          <button className="btn btn-error gap-2 flex-1" onClick={stop}>
            <Square size={20} /> Stop Recording
          </button>
        )}
      </div>

      {/* Live Preview */}
      {isRecording && (
        <video
          ref={liveRef}
          autoPlay
          playsInline
          muted
          className="w-full rounded bg-black"
        />
      )}

      {/* Video Playback */}
      {videoURL && (
        <div className="space-y-2">
          <video 
            ref={videoRef}
            src={videoURL} 
            className="w-full rounded bg-black"
          />
          <div className="flex gap-2">
            <button className="btn btn-sm btn-outline gap-2 flex-1" onClick={togglePlay}>
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button className="btn btn-sm btn-success gap-2 flex-1" onClick={download}>
              <Download size={16} /> Download
            </button>
            <button className="btn btn-sm btn-error gap-2" onClick={deleteVideo}>
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
