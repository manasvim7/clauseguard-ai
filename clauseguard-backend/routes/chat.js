const express = require("express");
const Document = require("../models/Document");
const { answerQuestion } = require("../services/gemini");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { documentId, question } = req.body;

    if (!documentId || !question) {
      return res.status(400).json({ success: false, message: "Missing documentId or question" });
    }

    const doc = await Document.findById(documentId);
    if (!doc) {
      return res.status(404).json({ success: false, message: "Document not found" });
    }

    const answer = await answerQuestion(doc.originalText, question);

    res.json({ success: true, answer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error answering question" });
  }
});

module.exports = router;