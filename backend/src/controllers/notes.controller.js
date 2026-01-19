import MeetingNote from "../models/MeetingNote.js";

const splitSentences = (text) => text.split(/(?<=[.!?])\s+/).filter(Boolean);
const toSummary = (text) => {
  const sentences = splitSentences(text);
  if (!sentences.length) return "No content provided.";
  return sentences.slice(0, 3).map((s) => s.trim()).join("\n");
};
const toActionItems = (text) => {
  const lines = text.split(/\r?\n/).map((l) => l.trim());
  const actions = lines.filter((l) => l.startsWith("-") || /\b(action|todo|follow up|next step)\b/i.test(l));
  if (actions.length) return actions.map((a) => a.replace(/^[-•]\s*/, "").trim());
  return ["(auto) Assign owners to key decisions", "(auto) Confirm deadlines", "(auto) Share summary" ];
};

export const summarizeNotes = async (req, res) => {
  try {
    const { text, title } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Text is required" });
    }
    const summary = toSummary(text);
    const actionItems = toActionItems(text).slice(0, 5);

    const note = await MeetingNote.create({
      user: req.user._id,
      title: title || "Auto summary",
      summary,
      actionItems,
    });

    res.json({ summary, actionItems, savedId: note._id, createdAt: note.createdAt });
  } catch (err) {
    console.error("summarizeNotes error", err);
    res.status(500).json({ message: "Failed to summarize" });
  }
};
