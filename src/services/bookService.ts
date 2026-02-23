import api from "./api";
import { Book } from "../types/book.types";

const API_KEY = process.env.EXPO_PUBLIC_GOOGLE_BOOKS_API_KEY as string;

export const searchBooks = async (query: string): Promise<Book[]> => {
  const response = await api.get(`volumes?q=${query}&key=${API_KEY}`);

  const items = response.data.items || [];

  return items.map((item: any) => ({
    id: item.id,
    title: item.volumeInfo.title,
    authors: item.volumeInfo.authors || [],
    publishedDate: item.volumeInfo.publishedDate || "N/A",
    description: item.volumeInfo.description,
    thumbnail: item.volumeInfo.imageLinks?.thumbnail,
    averageRating: item.volumeInfo.averageRating,
    categories: item.volumeInfo.categories || [],
  }));
};