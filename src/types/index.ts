export interface TrainingItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  provider: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  format: 'Video' | 'E-Learning' | 'Instructor-Led' | 'Document' | 'Workshop';
  completionDate?: string;
  language?: string;
  subtitles?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  results?: TrainingItem[];
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  selectedItems: TrainingItem[];
}
