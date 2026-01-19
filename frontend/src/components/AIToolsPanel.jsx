import { useState } from "react";
import {
  X,
  Sparkles,
  Mic,
  Video,
  Image,
  FileText,
  Languages,
  Smile,
  MessageCircle,
  FileSignature,
  Captions,
  ChevronRight,
  Film,
  Monitor,
  Presentation,
} from "lucide-react";
import VoiceRecorder from "./VoiceRecorder";
import ScreenRecorder from "./ScreenRecorder";
import ImageRecognition from "./ImageRecognition";
import AudioTranscriber from "./AudioTranscriber";
import MessageTranslator from "./MessageTranslator";
import ToneAnalyzer from "./ToneAnalyzer";
import MeetingNotesGenerator from "./MeetingNotesGenerator";
import SmartCompose from "./SmartCompose";
import SmartReplies from "./SmartReplies";
import LiveCaptions from "./LiveCaptions";
import VideoAnalyzer from "./VideoAnalyzer";
import PPTMaker from "./PPTMaker";

const toolList = [
  { id: "voice", label: "Voice Recorder", icon: Mic, description: "Record voice and download" },
  { id: "screen", label: "Screen Recorder", icon: Monitor, description: "Capture screen/window" },
  { id: "image", label: "Image Recognition", icon: Image, description: "Detect objects (mock)" },
  { id: "transcribe", label: "Audio Transcriber", icon: FileText, description: "Speech to text (mock)" },
  { id: "translate", label: "Translator", icon: Languages, description: "Translate text (mock)" },
  { id: "tone", label: "Tone Analyzer", icon: Smile, description: "Sentiment & tone (mock)" },
  { id: "compose", label: "Smart Compose", icon: FileSignature, description: "Suggest phrasing (mock)" },
  { id: "replies", label: "Smart Replies", icon: MessageCircle, description: "Quick replies (mock)" },
  { id: "notes", label: "Meeting Notes", icon: FileText, description: "Summaries (mock)" },
  { id: "captions", label: "Live Captions", icon: Captions, description: "Live captions (mock)" },
  { id: "analyzer", label: "Video Analyzer", icon: Film, description: "Extract audio & guess language" },
  { id: "ppt", label: "PPT Maker", icon: Presentation, description: "Create presentations" },
];

export default function AIToolsPanel({
  isOpen: controlledIsOpen,
  setIsOpen: setControlledIsOpen,
  activeTab: controlledActiveTab,
  setActiveTab: setControlledActiveTab,
  showTrigger = true,
}) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [internalActiveTab, setInternalActiveTab] = useState(null);

  const isOpen = controlledIsOpen ?? internalIsOpen;
  const activeTab = controlledActiveTab ?? internalActiveTab;

  const setOpen = (val) => {
    setInternalIsOpen(val);
    setControlledIsOpen?.(val);
  };

  const setActive = (val) => {
    setInternalActiveTab(val);
    setControlledActiveTab?.(val);
  };

  const openTool = (id) => {
    setActive(id);
    setOpen(true);
  };

  return (
    <>
      {showTrigger && (
        <button
          onClick={() => setOpen(!isOpen)}
          className="w-full btn btn-sm btn-outline gap-2 justify-between hover:btn-primary transition"
        >
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-amber-500" />
            <span className="font-semibold text-sm">AI Tools</span>
          </div>
          <ChevronRight size={16} />
        </button>
      )}

      {isOpen && (
        <div className="fixed right-0 top-0 h-screen w-96 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-slate-950/95 text-slate-100 shadow-2xl border-l border-slate-800 z-50 overflow-y-auto backdrop-blur-xl">
          <div className="sticky top-0 bg-gradient-to-r from-amber-500 to-orange-500 text-white p-4 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2">
              <Sparkles size={22} />
              <h2 className="text-lg font-bold">AI Tools</h2>
            </div>
            <button onClick={() => { setOpen(false); setActive(null); }} className="hover:bg-white/20 p-1 rounded">
              <X size={18} />
            </button>
          </div>

          <div className="p-4 space-y-3">
            {activeTab ? (
              <div className="space-y-3">
                <button onClick={() => setActive(null)} className="text-amber-400 hover:text-amber-300 text-sm font-semibold">← Back</button>
                {activeTab === "voice" && <VoiceRecorder />}
                {activeTab === "image" && <ImageRecognition />}
                {activeTab === "transcribe" && <AudioTranscriber />}
                {activeTab === "translate" && <MessageTranslator />}
                {activeTab === "tone" && <ToneAnalyzer />}
                {activeTab === "compose" && <SmartCompose />}
                {activeTab === "replies" && <SmartReplies />}
                {activeTab === "notes" && <MeetingNotesGenerator />}
                {activeTab === "captions" && <LiveCaptions />}
                {activeTab === "analyzer" && <VideoAnalyzer />}
                {activeTab === "screen" && <ScreenRecorder />}
                {activeTab === "ppt" && <PPTMaker />}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {toolList.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.id}
                      onClick={() => openTool(tool.id)}
                      className="w-full p-3 bg-slate-800/70 hover:bg-slate-700/80 rounded-lg border border-slate-700 text-left transition shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full bg-amber-200 text-amber-800">
                          <Icon size={18} />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-100">{tool.label}</p>
                          <p className="text-xs text-slate-300/80">{tool.description}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {isOpen && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={() => { setOpen(false); setActive(null); }} />}
    </>
  );
}
