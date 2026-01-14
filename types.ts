
export interface GenerationState {
  isProcessing: boolean;
  error: string | null;
  originalImage: string | null;
  resultImage: string | null;
  status: 'idle' | 'uploading' | 'processing' | 'done';
}

export interface ProcessingStep {
  message: string;
  duration: number;
}
