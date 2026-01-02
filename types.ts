
export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  color: string;
  achievements: string[];
  icon: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface ProfileData {
  name: string;
  tagline: string;
  bio: string;
  education: {
    institution: string;
    degree: string;
    period: string;
  }[];
  experience: Experience[];
}
