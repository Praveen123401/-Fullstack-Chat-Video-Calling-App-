import { useState } from "react";
import { MessageCircle, Brain, Sparkles, Send, Plus, Copy, Download } from "lucide-react";
import ChatGPTClone from "../components/ChatGPTClone";
import ClaudeClone from "../components/ClaudeClone";
import GeminiClone from "../components/GeminiClone";

const AIChatDashboardPage = () => {
  const [activeTab, setActiveTab] = useState("chatgpt");

  const aiModels = [
    {
      id: "chatgpt",
      name: "ChatGPT",
      icon: MessageCircle,
      color: "from-green-400 to-green-600",
      description: "Fast and versatile AI assistant",
      component: <ChatGPTClone />,
    },
    {
      id: "claude",
      name: "Claude",
      icon: Brain,
      color: "from-purple-400 to-purple-600",
      description: "Thoughtful and detailed responses",
      component: <ClaudeClone />,
    },
    {
      id: "gemini",
      name: "Gemini",
      icon: Sparkles,
      color: "from-blue-400 to-blue-600",
      description: "Google's advanced AI model",
      component: <GeminiClone />,
    },
  ];

  const activeModel = aiModels.find((m) => m.id === activeTab);
  const IconComponent = activeModel?.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-amber-400" size={32} />
            <h1 className="text-4xl font-bold text-white">AI Chat Dashboard</h1>
          </div>
          <p className="text-slate-400 text-lg">Compare and interact with ChatGPT, Claude, and Gemini all in one place</p>
        </div>

        {/* Model Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {aiModels.map((model) => {
            const ModelIcon = model.icon;
            const isActive = activeTab === model.id;
            return (
              <button
                key={model.id}
                onClick={() => setActiveTab(model.id)}
                className={`p-4 rounded-xl border-2 transition-all transform hover:scale-105 ${
                  isActive
                    ? `border-white bg-gradient-to-br ${model.color} text-white shadow-xl`
                    : "border-slate-700 bg-slate-800 hover:border-slate-600 text-slate-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <ModelIcon size={24} />
                  <div className="text-left">
                    <h3 className="font-bold text-lg">{model.name}</h3>
                    <p className="text-sm opacity-80">{model.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Chat Interface */}
        <div className="rounded-2xl border border-slate-700 bg-slate-900/50 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {IconComponent && <IconComponent size={24} className="text-white" />}
              <div>
                <h2 className="text-xl font-bold text-white">{activeModel?.name}</h2>
                <p className="text-sm text-slate-400">Chat with {activeModel?.name}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-slate-700 rounded-lg transition">
                <Plus size={20} className="text-slate-400" />
              </button>
            </div>
          </div>
          <div className="min-h-[600px]">{activeModel?.component}</div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "ChatGPT", desc: "OpenAI's powerful language model" },
            { title: "Claude", desc: "Anthropic's advanced AI assistant" },
            { title: "Gemini", desc: "Google's multimodal AI model" },
          ].map((info, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg border border-slate-700 bg-slate-800/50 hover:border-slate-600 transition"
            >
              <h3 className="font-bold text-white mb-2">{info.title}</h3>
              <p className="text-sm text-slate-400">{info.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIChatDashboardPage;
