// Download helper functions
export const downloadFile = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const downloadAudio = (audioBlob) => {
  downloadFile(audioBlob, `audio-${Date.now()}.mp3`);
};

export const downloadVideo = (videoBlob) => {
  downloadFile(videoBlob, `video-${Date.now()}.mp4`);
};

export const downloadChat = (messages, format = "txt") => {
  let content = "Chat History\n";
  content += `Exported: ${new Date().toLocaleString()}\n`;
  content += "=".repeat(50) + "\n\n";

  messages.forEach((msg) => {
    content += `${msg.user || "Unknown"}: ${msg.text || ""}\n`;
    if (msg.timestamp) {
      content += `[${new Date(msg.timestamp).toLocaleString()}]\n`;
    }
    content += "\n";
  });

  if (format === "txt") {
    downloadFile(new Blob([content], { type: "text/plain" }), `chat-${Date.now()}.txt`);
  } else if (format === "json") {
    const jsonContent = JSON.stringify(messages, null, 2);
    downloadFile(new Blob([jsonContent], { type: "application/json" }), `chat-${Date.now()}.json`);
  }
};

export const recordAudioStream = async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  return new MediaRecorder(stream);
};

export const recordVideoStream = async () => {
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: { cursor: "always" },
    audio: true,
  });
  return new MediaRecorder(stream);
};
