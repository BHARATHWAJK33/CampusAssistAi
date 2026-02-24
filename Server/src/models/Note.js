const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    courseCode: {
      type: String,
      required: true,
    },
    courseName: {
      type: String,
      required: true,
    },
    pdfName: {
      type: String,
      required: true,
    },
    pdfUrl: {
      type: String,
      required: true,
    },
    pdfPublicId: {
      type: String,
      required: true, // 🔥 REQUIRED FOR DELETE
    },
    uploadedBy: {
      userId: {
        type: String,
        required: true,
      },
      name: String,
      email: String,
    },
    likes: {
      type: Number,
      default: 0,
    },
    dislikes: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);
