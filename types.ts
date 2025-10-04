
export type Orientation = 'landscape' | 'portrait';

export interface Scene {
  id: string;
  name: string;
  prompt: string;
  thumbnail: string;
}

export interface ImageSource {
  type: 'upload' | 'description';
  file: File | null;
  description: string;
  preview: string | null;
}
