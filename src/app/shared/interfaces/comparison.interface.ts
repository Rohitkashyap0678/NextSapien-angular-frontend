export enum ComparisonType {
  TEXT_SIMILARITY = 'text_similarity',
  FACE_DETECTION = 'face_detection',
  COMBINED = 'combined',
}

export enum ComparisonStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export interface ITextSimilarityResult {
  similarity: number;
  confidence: number;
  processing_time: number;
}

export interface IFaceDetectionResult {
  faces_detected: number;
  face_similarity?: number;
  confidence: number;
  bounding_boxes?: Array<{
    x: number;
    y: number;
    width: number;
    height: number;
  }>;
  processing_time: number;
}

export interface IComparisonResult {
  textSimilarity?: ITextSimilarityResult;
  faceDetection?: IFaceDetectionResult;
  overallScore: number;
  confidence: number;
  processing_time: number;
}

export interface IProfileData {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
}

export interface IProfileComparison {
  readonly id: string;
  userId: string;
  profileA: IProfileData;
  profileB: IProfileData;
  comparisonType: ComparisonType;
  status: ComparisonStatus;
  result?: IComparisonResult;
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface ICreateComparisonRequest {
  profileA: {
    name: string;
    description?: string;
    imageUrl?: string;
  };
  profileB: {
    name: string;
    description?: string;
    imageUrl?: string;
  };
  comparisonType: ComparisonType;
} 