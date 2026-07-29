const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function analyzeDocument(documentText) {
  const prompt = `
You are a legal document analysis AI. Read the contract text below and return ONLY valid JSON (no markdown, no backticks, no extra text) in this exact structure:

{
  "contractType": "string (e.g. Employment Contract, Rental Agreement, NDA)",
  "riskLevel": "Low | Medium | High",
  "summary": "a 4-6 sentence plain English summary",
  "keyInfo": {
    "parties": "",
    "salaryOrAmount": "",
    "importantDates": "",
    "location": "",
    "noticePeriod": "",
    "otherKeyTerms": ""
  },
  "clauses": [
    { "title": "", "category": "", "originalText": "", "plainExplanation": "" }
  ],
  "risks": [
    { "clauseTitle": "", "riskLevel": "Low | Medium | High", "reason": "", "recommendation": "" }
  ]
}

Document text:
"""${documentText.slice(0, 15000)}"""
`;

  const response = await ai.models.generateContent({
    model: "gemini-flash-latest",
    contents: prompt
  });

  const responseText = response.text;
  const cleaned = responseText.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("Failed to parse Gemini JSON:", cleaned);
    throw new Error("AI response was not valid JSON");
  }
}
async function answerQuestion(documentText, question) {
  const prompt = `
You are answering questions about a legal document, based only on the document text provided below. Be concise, clear, and cite the relevant clause or section if possible. If the answer isn't in the document, say so honestly.

Document text:
"""${documentText.slice(0, 15000)}"""

Question: ${question}
`;

  const response = await ai.models.generateContent({
    model: "gemini-flash-latest",
    contents: prompt,
  });

  return response.text;
}

module.exports = { analyzeDocument, answerQuestion };
