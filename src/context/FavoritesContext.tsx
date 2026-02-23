import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Book } from "../types/book.types";

type FavoritesContextValue = {
  favorites: Book[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (book: Book) => void;
  loading: boolean;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "@bookexplorer:favorites";

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [favorites, setFavorites] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setFavorites(JSON.parse(stored));
        }
      } catch {
        // ignore storage errors for now
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  const persist = useCallback(async (next: Book[]) => {
    setFavorites(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors for now
    }
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.some((b) => b.id === id),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (book: Book) => {
      const exists = favorites.some((b) => b.id === book.id);
      if (exists) {
        persist(favorites.filter((b) => b.id !== book.id));
      } else {
        persist([...favorites, book]);
      }
    },
    [favorites, persist]
  );

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite, loading }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = (): FavoritesContextValue => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }
  return ctx;
};

