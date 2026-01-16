
export interface ScriptContent {
  title: string;
  description: string;
  tags: string[];
  segments: {
    timeframe: string;
    narration: string;
    visuals: string;
  }[];
}

export interface ThumbnailJob {
  id: string;
  prompt: string;
  url: string;
  createdAt: number;
}

export interface Task {
  id: string;
  title: string;
  status: 'pending' | 'completed';
  scheduledAt: string;
}

export interface VideoData {
  id: string;
  title: string;
  views: number;
  likes: number;
  comments: number;
  thumbnail: string;
  publishedAt: string;
  seoScore: number;
  description: string;
  tags: string[];
}

export interface SEOAdvice {
  field: 'Title' | 'Description' | 'Tags' | 'Thumbnail';
  issue: string;
  recommendation: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface AuditResult {
  overallScore: number;
  mistakes: string[];
  recommendations: SEOAdvice[];
}

export type ViewType = 'dashboard' | 'scripts' | 'thumbnails' | 'planner' | 'youtube';
