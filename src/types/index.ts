// src/types/index.ts
export type Publication = {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi?: string;
  link?: string;
  description?: string;
};