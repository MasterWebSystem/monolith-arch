export type ProjectCategory = 'Все' | 'Частные дома' | 'Интерьеры' | 'Общественные пространства';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Все'>;
  location: string;
  area: string;
  year: string;
  image: string;
  description: string;
  materials: string[];
}

export interface StatItem {
  value: string;
  label: string;
  description: string;
}

export interface StageItem {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
}

