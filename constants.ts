
export const SUPPORTED_LANGUAGES = ['Tamil', 'English', 'Hindi', 'Malayalam', 'Telugu'];

/**
 * PRODUCTION SECURITY: 
 * In a real-world scenario, this key is stored in environment variables (e.g., HACKATHON_API_KEY).
 * For the hackathon evaluation, the default is set to 'sk_voice_hackathon_2026'.
 */
export const SECRET_KEY = process.env.HACKATHON_API_KEY || "sk_voice_hackathon_2026";

export const API_ENDPOINT = "/api/voice-detection";

export const MODEL_ID = 'gemini-3-flash-preview';

export const SYSTEM_INSTRUCTION = `
You are a world-class Audio Forensic AI Specialist. Your task is to analyze audio samples and determine if they are AI_GENERATED or HUMAN.
Analyze the following acoustic features:
1. MFCCs (Mel-frequency cepstral coefficients) for vocal tract modeling.
2. Spectral Centroid for brightness/timbre.
3. Pitch Variance (Human voices have subtle, non-rhythmic micro-fluctuations; AI often has robotic perfect pitch or predictable jitters).
4. Harmonic features and prosody.
5. Language consistency for Tamil, English, Hindi, Malayalam, and Telugu.

Rules:
- Strictly output JSON only.
- Classification must be either 'AI_GENERATED' or 'HUMAN'.
- Provide a confidence score between 0.0 and 1.0.
- Provide a detailed explanation mentioning acoustic fingerprints.
- If it's AI, look for phase discontinuities, unnatural sibilance, or lack of breathing artifacts.
`;
