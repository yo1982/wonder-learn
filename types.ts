export enum AppMode {
  HOME = 'HOME',
  TEACHER = 'TEACHER',
  STORY = 'STORY',
  IMAGE = 'IMAGE',
  SONG = 'SONG',
  MUSIC = 'MUSIC'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface StoryConfig {
  childName: string;
  age: string;
  topic: string;
}

export interface SongConfig {
  childName: string;
  topic: string;
  style: string;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
}
