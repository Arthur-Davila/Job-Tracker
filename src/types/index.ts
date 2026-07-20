export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  status: 'waiting' | 'todo' | 'approved' | 'interview';
  requirements: string[];
  level: 'junior' | 'estagio' | 'pleno' | 'senior';
  datePosted: string;
  salary?: string;
}

export interface StatusCounts {
  waiting: number;
  todo: number;
  approved: number;
  interview: number;
}

export interface ChartData {
  name: string;
  value: number;
}

// Novos tipos para pesquisa de vagas
export interface JobSearchResult {
  id: string;
  title: string;
  company: string;
  location: string;
  level: 'junior' | 'estagio' | 'pleno' | 'senior' | 'trainee';
  isRemote: boolean;
  salary?: string;
  requirements: string[];
  source: 'gupy' | 'glassdoor' | 'ciee' | 'email' | 'telegram' | 'whatsapp';
  sourceIcon: string;
  url: string;
  postedDate: string;
  description?: string;
  applied?: boolean;
  notes?: string;
}

export interface SearchFilters {
  keyword: string;
  level: string;
  location: string;
  isRemote: boolean;
  sources: string[];
  dateRange: 'today' | 'week' | 'month' | 'all';
}

export type SearchSource = 'gupy' | 'glassdoor' | 'ciee' | 'email' | 'telegram' | 'whatsapp';
