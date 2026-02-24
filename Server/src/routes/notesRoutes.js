const express = require("express");
const Note = require("../models/Note");
const auth = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");
const validatePdf = require("../utils/pdfValidator");
const uploadPdf = require("../utils/uploadToCloudinary");
const deleteFromCloudinary = require("../utils/deleteFromCloudinary");

const router = express.Router();

// ==========================
// CREATE NOTE
// ==========================
router.post("/", auth, upload.single("file"), async (req, res) => {
  try {
    const { courseCode, courseName } = req.body;

    if (!courseCode || !courseName) {
      return res.status(400).json({ error: "Missing fields" });
    }

    if (!req.file) {
      return res.status(400).json({ error: "PDF file required" });
    }

    // Validate PDF
    const validation = await validatePdf(req.file.buffer);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.message });
    }

    // Upload to Cloudinary
    const uploadResult = await uploadPdf(
      req.file.buffer,
      req.file.originalname
    );

    // Save to DB
    const note = await Note.create({
      courseCode,
      courseName,
      pdfName: req.file.originalname,
      pdfUrl: uploadResult.secure_url,
      pdfPublicId: uploadResult.public_id,
      uploadedBy: {
        userId: req.userId,
        name: req.user.name,
        email: req.user.email,
      },
    });

    res.status(201).json({
      message: "Note uploaded successfully",
      note,
    });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ error: "Upload failed" });
  }
});

// ==========================
// DOWNLOAD PDF (SIMPLE)
// ==========================
router.get("/download/:id", auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    // Just send Cloudinary URL
    res.json({ url: note.pdfUrl });

  } catch (err) {
    console.error("DOWNLOAD ERROR:", err);
    res.status(500).json({ error: "Download failed" });
  }
});

// ==========================
// GET MY NOTES
// ==========================
router.get("/my", auth, async (req, res) => {
  const notes = await Note.find({
    "uploadedBy.userId": req.userId,
  }).sort({ createdAt: -1 });

  res.json(notes);
});

// ==========================
// SEARCH NOTES
// ==========================
router.get("/", async (req, res) => {
  const q = req.query.q?.trim();

  let filter = {};
  if (q) {
    filter = {
      $expr: {
        $or: [
          { $regexMatch: { input: "$courseCode", regex: q, options: "i" } },
          { $regexMatch: { input: "$courseName", regex: q, options: "i" } },
        ],
      },
    };
  }

  const notes = await Note.find(filter).sort({ createdAt: -1 });
  res.json(notes);
});

// ==========================
// DELETE NOTE
// ==========================
router.delete("/:id", auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    if (String(note.uploadedBy.userId) !== String(req.userId)) {
      return res.status(403).json({ error: "Access denied" });
    }

    await deleteFromCloudinary(note.pdfPublicId);
    await note.deleteOne();

    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ error: "Delete failed" });
  }
});

module.exports = router;
