import {
  View,
  TextInput,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useMemo, useState } from "react";
import { searchBooks } from "../services/bookService";
import { Book } from "../types/book.types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import BookCard from "../components/BookCard";
import { useThemeMode } from "../context/ThemeContext";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { isDark } = useThemeMode();

  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState<"none" | "rating" | "year">("none");
  const [authorFilter, setAuthorFilter] = useState("");
  const [genreFilter, setGenreFilter] = useState("");

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (!text.trim()) {
      setBooks([]);
      setError("");
      return;
    }
    try {
      setLoading(true);
      setError("");
      const results = await searchBooks(text);
      setBooks(results);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedBooks = useMemo(() => {
    let result = [...books];

    if (authorFilter.trim()) {
      const needle = authorFilter.trim().toLowerCase();
      result = result.filter((b) =>
        (b.authors || []).some((a) => a.toLowerCase().includes(needle))
      );
    }

    if (genreFilter.trim()) {
      const needle = genreFilter.trim().toLowerCase();
      result = result.filter((b) =>
        (b.categories || []).some((c) => c.toLowerCase().includes(needle))
      );
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) => (b.averageRating || 0) - (a.averageRating || 0)
      );
    } else if (sortBy === "year") {
      const getYear = (date?: string) => {
        if (!date) return 0;
        const match = date.match(/\d{4}/);
        return match ? parseInt(match[0], 10) : 0;
      };
      result.sort((a, b) => getYear(b.publishedDate) - getYear(a.publishedDate));
    }

    return result;
  }, [books, authorFilter, genreFilter, sortBy]);

  return (
    <SafeAreaView style={[styles.safe, isDark && styles.safeDark]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={isDark ? "#000000" : "#ffffff"}
      />

      <View style={[styles.container, isDark && styles.containerDark]}>
        {/* Header */}
        <Text style={[styles.heading, isDark && styles.headingDark]}>
          Find your book
        </Text>

        {/* Search Bar */}
        <View style={[styles.searchBox, isDark && styles.searchBoxDark]}>
          <Text style={[styles.searchIcon, isDark && styles.mutedText]}>⌕</Text>
          <TextInput
            placeholder="Search by title or author..."
            placeholderTextColor={isDark ? "#777777" : "#aaa"}
            value={query}
            onChangeText={handleSearch}
            style={[styles.input, isDark && styles.inputDark]}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(""); setBooks([]); }}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Sort & Filter row */}
        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={[
              styles.chip,
              sortBy === "rating" && styles.chipActive,
            ]}
            onPress={() =>
              setSortBy((prev) => (prev === "rating" ? "none" : "rating"))
            }
          >
            <Text
              style={[
                styles.chipText,
                sortBy === "rating" && styles.chipTextActive,
              ]}
            >
              Sort: Rating
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.chip,
              sortBy === "year" && styles.chipActive,
            ]}
            onPress={() =>
              setSortBy((prev) => (prev === "year" ? "none" : "year"))
            }
          >
            <Text
              style={[
                styles.chipText,
                sortBy === "year" && styles.chipTextActive,
              ]}
            >
              Sort: Year
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.filterRow}>
          <TextInput
            value={authorFilter}
            onChangeText={setAuthorFilter}
            placeholder="Filter by author"
            placeholderTextColor={isDark ? "#777777" : "#aaa"}
            style={[
              styles.filterInput,
              styles.filterInputLeft,
              isDark && styles.filterInputDark,
            ]}
          />
          <TextInput
            value={genreFilter}
            onChangeText={setGenreFilter}
            placeholder="Filter by genre"
            placeholderTextColor={isDark ? "#777777" : "#aaa"}
            style={[
              styles.filterInput,
              styles.filterInputRight,
              isDark && styles.filterInputDark,
            ]}
          />
        </View>

        {/* Loading */}
        {loading && (
          <ActivityIndicator color="#1ABC9C" size="large" style={styles.loader} />
        )}

        {/* Error */}
        {!!error && (
          <Text style={[styles.error, isDark && styles.errorDark]}>{error}</Text>
        )}

        {/* Welcome state */}
        {!loading && !error && query.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📚</Text>
            <Text style={[styles.emptyText, isDark && styles.mutedText]}>
              Search for any book to get started
            </Text>
          </View>
        )}

        {/* No results */}
        {!loading && !error && query.length > 0 && books.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={[styles.emptyText, isDark && styles.mutedText]}>
              No results for "{query}"
            </Text>
          </View>
        )}

        {/* Book List */}
        <FlatList
          data={filteredAndSortedBooks}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <BookCard
              book={item}
              onPress={() => navigation.navigate("Details", { book: item })}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  safeDark: { backgroundColor: "#000000" },
  container: { flex: 1, paddingHorizontal: 20 },
  containerDark: { backgroundColor: "#000000" },

  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1a1a1a",
    marginTop: 20,
    marginBottom: 16,
  },
  headingDark: {
    color: "#ffffff",
  },

  /* ── Search ── */
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 20,
  },
  searchBoxDark: {
    backgroundColor: "#1a1a1a",
  },
  searchIcon: { fontSize: 20, color: "#aaa", marginRight: 8 },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#1a1a1a",
    padding: 0,
    outlineWidth: 0,
  },
  inputDark: {
    color: "#ffffff",
  },
  clearBtn: { fontSize: 13, color: "#aaa", paddingLeft: 8 },

  controlsRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
chip: {
  paddingHorizontal: 14,
  paddingVertical: 8,
  borderRadius: 999,
  borderWidth: 1.5,
  borderColor: "#1ABC9C",
  marginRight: 8,
  backgroundColor: "#f0fdf9",
},
chipActive: {
  backgroundColor: "#1ABC9C",
  borderColor: "#1ABC9C",
},
chipText: {
  fontSize: 12.5,
  color: "#1ABC9C",
  fontWeight: "600",
},
chipTextActive: {
  color: "#ffffff",
  fontWeight: "700",
},
  filterRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  filterInput: {
    flex: 1,
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#e3e3e3",
    color: "#1a1a1a",
  },
  filterInputLeft: {
    marginRight: 6,
  },
  filterInputRight: {
    marginLeft: 6,
  },
  filterInputDark: {
    borderColor: "#333333",
    backgroundColor: "#1a1a1a",
    color: "#ffffff",
  },

  loader: { marginTop: 40 },
  error: {
    color: "#e05252",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },
  errorDark: {
    color: "#ff8080",
  },

  /* ── Empty / Welcome ── */
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 80,
  },
  emptyEmoji: { fontSize: 44, marginBottom: 12 },
  emptyText: { fontSize: 14, color: "#aaa", textAlign: "center" },
  mutedText: { color: "#aaaaaa" },

  /* ── List ── */
  list: { paddingBottom: 40 },
  separator: { height: 1, backgroundColor: "#f0f0f0" },

  /* List item styles now come from BookCard */
});