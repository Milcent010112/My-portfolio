
export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
  imageUrl: string;
  category: 'Full Stack' | 'AI/ML' | 'Data Science' | 'Frontend';
  updatedAt: string;
}

export interface Skill {
  name: string;
  level?: number; // 0-100, optional now as we have a list
  category: 'Frontend' | 'Backend' | 'AI/Data' | 'Tools' | 'Soft Skills' | 'Languages' | 'Certifications';
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}