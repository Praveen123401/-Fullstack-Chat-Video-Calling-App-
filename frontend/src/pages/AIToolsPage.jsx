import VoiceRecorder from "../components/VoiceRecorder";
import VoiceToLyrics from "../components/VoiceToLyrics";
import VideoRecorder from "../components/VideoRecorder";
import ScreenRecorder from "../components/ScreenRecorder";
import ImageRecognition from "../components/ImageRecognition";
import AudioTranscriber from "../components/AudioTranscriber";
import MessageTranslator from "../components/MessageTranslator";
import ToneAnalyzer from "../components/ToneAnalyzer";
import MeetingNotesGenerator from "../components/MeetingNotesGenerator";
import SmartCompose from "../components/SmartCompose";
import SmartReplies from "../components/SmartReplies";
import LiveCaptions from "../components/LiveCaptions";
import { useThemeStore } from "../store/useThemeStore";
import VideoAnalyzer from "../components/VideoAnalyzer";
import PPTMaker from "../components/PPTMaker";
import { Mic, Video, Image, FileText, Languages, Smile, Sparkles, MessageSquare, StickyNote, Subtitles, Film, Monitor, Music, Clapperboard, Presentation } from "lucide-react";

const cards = [
  { id: "voice", title: "Voice Recorder", accent: "accent-voice", note: "Capture and download quick voice memos.", component: <VoiceRecorder />, icon: Mic },
  { id: "lyrics", title: "Voice to Lyrics", accent: "accent-lyrics", note: "Convert voice recordings to lyrics.", component: <VoiceToLyrics />, icon: Music },
  { id: "video", title: "Video Recorder", accent: "accent-video", note: "Record webcam videos in multiple qualities.", component: <VideoRecorder />, icon: Video },
  { id: "screen", title: "Screen Recorder", accent: "accent-screen", note: "Capture screen/window with audio.", component: <ScreenRecorder />, icon: Monitor },
  { id: "image", title: "Image Recognition", accent: "accent-image", note: "Identify objects from an uploaded image.", component: <ImageRecognition />, icon: Image },
  { id: "transcribe", title: "Audio Transcriber", accent: "accent-transcribe", note: "Turn recorded audio into text.", component: <AudioTranscriber />, icon: FileText },
  { id: "translate", title: "Translator", accent: "accent-translate", note: "Translate messages between languages.", component: <MessageTranslator />, icon: Languages },
  { id: "tone", title: "Tone Analyzer", accent: "accent-tone", note: "Check sentiment and tone of text.", component: <ToneAnalyzer />, icon: Smile },
  { id: "compose", title: "Smart Compose", accent: "accent-compose", note: "Generate quick drafts and replies.", component: <SmartCompose />, icon: Sparkles },
  { id: "replies", title: "Smart Replies", accent: "accent-replies", note: "One-tap suggested responses.", component: <SmartReplies />, icon: MessageSquare },
  { id: "notes", title: "Meeting Notes", accent: "accent-notes", note: "Summarize calls and meetings.", component: <MeetingNotesGenerator />, icon: StickyNote },
  { id: "captions", title: "Live Captions", accent: "accent-captions", note: "Live transcription for accessibility.", component: <LiveCaptions />, icon: Subtitles },
  { id: "analyzer", title: "Video Analyzer", accent: "accent-analyzer", note: "Mock mp3/audio extraction + language guess.", component: <VideoAnalyzer />, icon: Film },
  { id: "ppt", title: "PPT Maker", accent: "accent-ppt", note: "Create presentations easily.", component: <PPTMaker />, icon: Presentation },
];

const featuredThemes = ["aurora", "midnight", "sunrise", "cyberpunk"];

const cssDownloadContent = `/* AI Dashboard styles */
.ai-page { min-height: 100vh; padding: 24px; background: radial-gradient(circle at 20% 20%, rgba(80, 175, 255, 0.25), transparent 35%), radial-gradient(circle at 80% 0%, rgba(255, 140, 102, 0.2), transparent 30%), linear-gradient(135deg, #0f172a, #0b1220 40%, #0f172a); color: #e8ecf5; }
.ai-hero { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 28px; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.08); background: linear-gradient(120deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.02)); box-shadow: 0 18px 36px rgba(0, 0, 0, 0.25); }
.ai-grid { margin-top: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 18px; }
.ai-card { border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; padding: 18px; background: linear-gradient(160deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.01)); box-shadow: 0 14px 32px rgba(0, 0, 0, 0.2); }
.ai-chip { padding: 6px 10px; border-radius: 999px; font-size: 12px; letter-spacing: 0.02em; border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.05); color: #f8fafc; }
/* Feel free to adjust the palette and border radii here. */`;

export default function AIToolsPage() {
  const { theme, setTheme } = useThemeStore();

  const downloadCss = () => {
    const blob = new Blob([cssDownloadContent], { type: "text/css" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-dashboard.css";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="ai-page">
      <div className="ai-hero">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="ai-logo-badge">
              <Sparkles size={24} className="ai-logo-icon" />
            </div>
            <div>
              <p className="ai-kicker">✨ POWERED BY AI</p>
              <h1 className="ai-title">AI Tools Dashboard</h1>
            </div>
          </div>
          <p className="ai-subtitle">Explore powerful AI utilities all in one place. Voice/video tools use browser capture; mock integrations ready for production APIs.</p>
          <div className="ai-actions">
            <div className="ai-theme-row" aria-label="Theme quick picks">
              {featuredThemes.map((item) => (
                <button
                  key={item}
                  className={`ai-theme-chip ${theme === item ? "ai-theme-chip--active" : ""}`}
                  onClick={() => setTheme(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
            <button className="ai-btn" type="button" onClick={downloadCss}>
              💾 Download CSS
            </button>
          </div>
        </div>
        <div className="ai-hero-stats">
          <div className="ai-stat-card">
            <div className="ai-stat-number">{cards.length}</div>
            <div className="ai-stat-label">Tools Available</div>
          </div>
        </div>
      </div>

      <div className="ai-grid">
        {cards.map((card) => {
          const IconComponent = card.icon;
          return (
            <div key={card.id} className={`ai-card ${card.accent}`}>
              <div className="ai-card-header">
                <div className="ai-card-icon-wrapper">
                  <IconComponent size={20} className="ai-card-icon" />
                </div>
                <div className="flex-1">
                  <h3 className="ai-card-title">{card.title}</h3>
                  <p className="ai-note">{card.note}</p>
                </div>
              </div>
              <div className="ai-card-body">{card.component}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
