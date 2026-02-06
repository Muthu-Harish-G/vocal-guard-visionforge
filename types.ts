
export type Language = 'Tamil' | 'English' | 'Hindi' | 'Malayalam' | 'Telugu';

export enum Classification {
  AI_GENERATED = 'AI_GENERATED',
  HUMAN = 'HUMAN'
}

export interface DetectionRequest {
  language: Language;
  audioFormat: 'mp3';
  audioBase64: string;
}

export interface DetectionResponse {
  status: 'success' | 'error';
  language?: Language;
  classification?: Classification;
  confidenceScore?: number;
  explanation?: string;
  message?: string;
  metadata?: {
    pitchVariance: number;
    spectralCentroid: number;
    harmonicConsistency: number;
  };
}

export interface ApiResponse {
  data: DetectionResponse;
  timestamp: string;
  latency: string;
}
