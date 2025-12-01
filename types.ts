export interface SlideContent {
  id: number;
  title: string;
  subtitle?: string;
  text: string[];
  imagePrompt?: string; // Description for placeholder
  imageUrl?: string;
  isImageVideo?: boolean; // Flag to indicate if first image is actually a video
  secondImageUrl?: string;
  isSecondImageVideo?: boolean; // Flag to indicate if second image is actually a video
  videoUrl?: string;
  layout: 'cover' | 'profile' | 'content-left' | 'content-right' | 'rpg-menu' | 'rokid-buff' | 'video-slide' | 'dual-vertical-images' | 'skill-tree' | 'ar-vision';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum GameState {
  IDLE,
  LOADING,
  ERROR,
}