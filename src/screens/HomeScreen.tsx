import {
  View,
  TextInput,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useState } from "react";
import { searchBooks } from "../services/bookService";
import { Book } from "../types/book.types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.container}>
        {/* Header */}
        <Text style={styles.heading}>Find your book</Text>

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            placeholder="Search by title or author..."
            placeholderTextColor="#aaa"
            value={query}
            onChangeText={handleSearch}
            style={styles.input}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(""); setBooks([]); }}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Loading */}
        {loading && (
          <ActivityIndicator color="#1ABC9C" size="large" style={styles.loader} />
        )}

        {/* Error */}
        {!!error && <Text style={styles.error}>{error}</Text>}

        {/* Welcome state */}
        {!loading && !error && query.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📚</Text>
            <Text style={styles.emptyText}>Search for any book to get started</Text>
          </View>
        )}

        {/* No results */}
        {!loading && !error && query.length > 0 && books.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>No results for "{query}"</Text>
          </View>
        )}

        {/* Book List */}
        <FlatList
          data={books}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => navigation.navigate("Details", { book: item })}
            >
              {/* Thumbnail */}
              {item.thumbnail ? (
                <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
              ) : (
                <View style={styles.thumbPlaceholder}>
                  <Text style={styles.thumbEmoji}>📖</Text>
                </View>
              )}

              {/* Info */}
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.cardAuthor} numberOfLines={1}>
                  {item.authors?.[0] ?? "Unknown Author"}
                </Text>
                {!!item.publishedDate && (
                  <Text style={styles.cardDate}>{item.publishedDate}</Text>
                )}
                <View style={styles.starsRow}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Text
                      key={i}
                      style={
                        i < Math.round(item.averageRating ?? 4)
                          ? styles.starOn
                          : styles.starOff
                      }
                    >
                      ★
                    </Text>
                  ))}
                </View>
              </View>

              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, paddingHorizontal: 20 },

  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1a1a1a",
    marginTop: 20,
    marginBottom: 16,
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
  searchIcon: { fontSize: 20, color: "#aaa", marginRight: 8 },
  input: { flex: 1, fontSize: 14, color: "#1a1a1a", padding: 0, outlineWidth: 0 },
  clearBtn: { fontSize: 13, color: "#aaa", paddingLeft: 8 },

  loader: { marginTop: 40 },
  error: {
    color: "#e05252",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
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

  /* ── List ── */
  list: { paddingBottom: 40 },
  separator: { height: 1, backgroundColor: "#f0f0f0" },

  /* ── Card ── */
  card: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  thumb: {
    width: 58,
    height: 80,
    borderRadius: 8,
    marginRight: 14,
    backgroundColor: "#eee",
  },
  thumbPlaceholder: {
    width: 58,
    height: 80,
    borderRadius: 8,
    marginRight: 14,
    backgroundColor: "#edf9f6",
    justifyContent: "center",
    alignItems: "center",
  },
  thumbEmoji: { fontSize: 22 },
  cardInfo: { flex: 1 },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 3,
    lineHeight: 19,
  },
  cardAuthor: { fontSize: 12.5, color: "#666", marginBottom: 2 },
  cardDate: { fontSize: 11.5, color: "#aaa", marginBottom: 5 },
  starsRow: { flexDirection: "row" },
  starOn: { color: "#FFB800", fontSize: 12, marginRight: 1 },
  starOff: { color: "#e0e0e0", fontSize: 12, marginRight: 1 },
  arrow: { fontSize: 24, color: "#ccc", paddingLeft: 8 },
});