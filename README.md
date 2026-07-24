# ClauseGuard AI

AI-powered legal document intelligence platform that helps users understand contracts by extracting key information, identifying potentially risky clauses, explaining legal language in plain English, and enabling document-aware conversational Q&A.

## Features
- Upload any PDF contract (offer letters, rental agreements, NDAs, etc.)
- AI-generated plain-English summary
- Automatic clause detection and categorization
- Risk analysis with severity levels and recommendations
- Document-aware chat - ask questions and get answers grounded in the actual contract

## Tech Stack
Frontend: React, Vite, Tailwind CSS, React Router
Backend: Node.js, Express, MongoDB
AI: Google Gemini API

## Project Structure
clauseguard-ai/
- clauseguard-backend/   (Express API, PDF parsing, Gemini integration)
- clauseguard-frontend/  (React app)

## Running Locally

Backend:
cd clauseguard-backend
npm install
npm run dev

Frontend:
cd clauseguard-frontend
npm install
npm run dev
