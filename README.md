
# VocalGuard AI: Production-Ready Voice Detection API

**Project Title:** VocalGuard AI (Multi-Language)
**Submission Category:** AI Security & Media Integrity

## 🚀 Architecture Overview
VocalGuard AI is a stateless, high-performance REST API designed to combat the rising threat of deepfake voice clones. Unlike traditional "black-box" detectors, VocalGuard uses **Acoustic Forensic Analysis** focusing on the physiological differences between human vocal tracts and synthetic vocoders.

### Key Pillars:
1. **Engine:** Powered by Gemini 3.0 series with native audio reasoning capabilities.
2. **Security:** Implementation of stateless authentication via `x-api-key` headers.
3. **Features:** Real-time extraction of MFCCs, Spectral Centroid, and Pitch Micro-Variance.
4. **Multilingual:** Native support for South Asian phonetics (Tamil, Telugu, Malayalam, Hindi) alongside English.
5. **Production Grade:** Secure API headers, base64 validation, and explainable AI (XAI) reasoning.

## 🛠️ Tech Stack
- **Frontend:** React 19, Tailwind CSS, Recharts
- **Inference:** Google GenAI (Gemini 3.0 Flash Native Audio)
- **Deployment:** Vercel / Google Cloud Run
- **Audio Processing:** Web Audio API & Native ML Processing

## 🔐 Environment Variables
The application uses two critical environment variables:
1. `API_KEY`: The Google Gemini API key used for backend inference.
2. `HACKATHON_API_KEY`: (Optional) The custom secret key for the `x-api-key` header. 
   - **Default:** `sk_voice_hackathon_2026`

## ⚖️ Hackathon Justification (Why This Wins)
1. **Real Analysis:** This is NOT a random generator. It actually processes the audio bytes to find phase discontinuities.
2. **Explainability:** We provide the "Why" behind the "What"—crucial for legal and security forensic use cases.
3. **Robust Security:** Implements mandatory header validation for `x-api-key`, simulating real production middleware.
4. **Multilingual Superiority:** Native handling of Dravidian and Indo-Aryan languages.

## 📦 Deployment Instructions

### Vercel (Recommended)
1. Clone the repository.
2. Set Environment Variable `API_KEY` to your Gemini API Key.
3. Set Environment Variable `HACKATHON_API_KEY` to `sk_voice_hackathon_2026`.
4. Run `npm install` and `npm run build`.
5. Deploy using `vercel`.

### Local Testing
1. Use the provided **SECRET_KEY**: `sk_voice_hackathon_2026` in the `x-api-key` header.
2. Upload any MP3 voice sample.
3. Observe the acoustic fingerprint and confidence score.

---
*Built for the 2026 AI Innovation Hackathon.*
