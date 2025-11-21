export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  category: 'Algemeen' | 'Veiligheid' | 'Groen' | 'Evenementen' | 'Wonen' | 'Infrastructuur';
  date: string;
  imageUrl: string;
  content: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  status: 'Gepland' | 'Lopend' | 'Voltooid';
  progress: number;
  imageUrl: string;
  location: string;
  category?: string;
}

export interface Activity {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Jeugd' | 'Senioren' | 'Algemeen' | 'Sport' | 'Cultuur';
  description: string;
}

export interface User {
  id: string;
  name: string;
  role: 'member' | 'admin';
  email: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface CommunityLink {
  id: number;
  name: string;
  category: 'Verenigingen' | 'Zorg' | 'Onderwijs' | 'Gemeente' | 'Hulpdiensten';
  url: string;
  description: string;
  icon?: string;
}

export interface VisionPoint {
  id: number;
  title: string;
  description: string;
  theme: 'Wonen' | 'Groen' | 'Verkeer';
  year: number;
  coordinates: { x: number; y: number }; // Percentage for mock map
}

export interface BoardMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  email: string;
}

export interface Document {
  id: number;
  title: string;
  type: 'PDF' | 'DOCX';
  date: string;
  category: 'Notulen' | 'Beleid' | 'Jaarverslag';
}