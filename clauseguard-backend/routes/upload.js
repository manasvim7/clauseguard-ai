const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const fs = require("fs");
const { analyzeDocument } = require("../services/gemini");
const Document = require("../models/Document");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const filePath = req.file.path;
    const fileBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(fileBuffer);
    const extractedText = pdfData.text;

    const analysis = await analyzeDocument(extractedText);

    const savedDoc = await Document.create({
      originalText: extractedText,
      analysis,
    });

    fs.unlinkSync(filePath);

    res.json({
      success: true,
      documentId: savedDoc._id,
      pages: pdfData.numpages,
      analysis,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error processing document" });
  }
});

module.exports = router;