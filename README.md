# Hannah's Study Guide

A calm, mobile-first study companion for **JAMB (UTME)**, **WAEC (WASSCE)**, and **NECO (SSCE)**—built as a gift for Hannah.

## Features
- **Zero-Friction Entry:** Pick **JAMB**, **WAEC**, or **NECO** → pick a subject → start studying in 2 taps.
- **No Pressure, No Slacking:**
  - **Calm Practice Mode:** No countdown clock, gentle hints, and instant feedback.
  - **Exam Mode:** Optional timed simulation with real exam grading.
  - **Daily Micro-Goal & Streak:** Encourages steady 10-question daily wins.
  - **Quick Fix Deck:** Automatically collects missed questions for a 2-minute review.
- **Real Exam Grading:**
  - **JAMB:** Projected `/400` score against university cut-off benchmarks (`150` floor, `200+` strong, `250+` competitive).
  - **WAEC & NECO:** Official 9-point `A1–F9` scale, distinguishing **Credits (`A1–C6`)** from Ordinary Passes (`D7–E8`).
- **AI Study Coach & Theory Grader:**
  - Step-by-step explanations and follow-up Q&A (`OpenAI gpt-4o-mini` when `OPENAI_API_KEY` is set, with a built-in fallback).
  - WAEC/NECO Paper II Essay/Theory grading against marking schemes.
- **Discreet Parent Progress Snapshot:** PIN-protected (`2026` default) view of Hannah's streak, accuracy, subject readiness, and weak topics.

## Setup & Running Locally
```bash
cd hannahs-study-guide
cp .env.example .env
npm install
npm run dev
```
- Frontend (mobile-first): `http://localhost:5173`
- Backend API: `http://localhost:3001`

### Optional API Keys (`.env`)
- `OPENAI_API_KEY`: Unlocks live conversational AI tutoring & AI essay grading.
- `ALOC_API_KEY`: Connects to [ALOC Station](https://aloc.com.ng) for thousands of additional live past questions.
- `PARENT_PIN`: Custom 4-digit PIN for the Parent Progress Snapshot (defaults to `2026`).

## Production Build
```bash
npm run build
npm start
```
