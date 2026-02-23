export interface Book {
  id: string;
  title: string;
  authors: string[];
  publishedDate: string;
  description?: string;
  thumbnail?: string;
  averageRating?: number;
  categories?: string[];
}