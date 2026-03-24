# 🌱 AgriVoice - Digital Financial Inclusion Platform

**AgriVoice** is a **voice-first**, multilingual, and highly accessible MVP web application designed specifically to promote financial inclusion and climate-smart agriculture for rural farmers across Africa. 

By prioritizing extremely intuitive voice navigation, vibrant visual iconography, and culturally adaptive layouts, AgriVoice successfully breaches the literacy barrier—enabling farmers to effortlessly record their daily agricultural practices, complete financial literacy modules, and calculate an inclusive credit score to unlock access to microloans.

## 🚀 Core Features

*   🎤 **Voice-First Navigation:** Built-in Speech-to-Text and natural Text-to-Speech (STT/TTS) utilizing native Web Speech API. Handles English (US/NG), Hausa, Igbo, Yoruba, and French seamlessly.
*   📚 **Interactive Financial Literacy (Learn):** Immersive, gamified storytelling micro-modules focusing on savings, budgeting, and climate-smart agriculture.
*   🌱 **Climate-Smart Tracker (Record):** A highly visual dashboard for farmers to record water conservation, organic fertilizer usage, and tree planting with proof tags.
*   📊 **Financial Inclusion Credit Engine (Score):** A fully functional Next.js + Prisma backend calculating an "AgriScore" (0-100) dynamically reacting to education completion, sustainability tracking, and activity consistency.
*   💼 **Lender / NGO Dashboard:** An insightful desktop interface aggregating rural farmer analytics and highlighting loan-readiness.

## 🛠️ Tech Stack & Architecture

*   **Framework**: Next.js (App Router)
*   **Styling**: Tailwind CSS v4, Framer Motion (Micro-animations)
*   **Backend & DB**: Next.js Serverless Routes, PostgreSQL via Prisma ORM
*   **Cloud Context**: Designed for PWA deployment with offline caching support

## 💻 Running Locally

1. Install all dependencies:
```bash
npm install
```
2. Initialize the Prisma database client:
```bash
npx prisma generate
```
3. Start the Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the localized farmer hub!
