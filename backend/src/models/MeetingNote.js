import mongoose from "mongoose";

const meetingNoteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, default: "Auto summary" },
    summary: { type: String, required: true },
    actionItems: [{ type: String }],
  },
  { timestamps: true }
);

const MeetingNote = mongoose.model("MeetingNote", meetingNoteSchema);
export default MeetingNote;
