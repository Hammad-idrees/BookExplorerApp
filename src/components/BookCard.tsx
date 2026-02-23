import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Book } from "../types/book.types";

interface Props {
  book: Book;
  onPress: () => void;
}

export default function BookCard({ book, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      {book.thumbnail ? (
        <Image source={{ uri: book.thumbnail }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imagePlaceholderText}>📖</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.authors?.[0] ?? "Unknown Author"}
        </Text>

        {!!book.publishedDate && (
          <Text style={styles.date}>{book.publishedDate}</Text>
        )}

        {!!book.averageRating && (
          <View style={styles.starsRow}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Text
                key={i}
                style={i < Math.round(book.averageRating!) ? styles.starOn : styles.starOff}
              >
                ★
              </Text>
            ))}
            <Text style={styles.ratingValue}>{book.averageRating.toFixed(1)}</Text>
          </View>
        )}
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  image: {
    width: 58,
    height: 80,
    borderRadius: 8,
    marginRight: 14,
    backgroundColor: "#eee",
  },
  imagePlaceholder: {
    width: 58,
    height: 80,
    borderRadius: 8,
    marginRight: 14,
    backgroundColor: "#edf9f6",
    justifyContent: "center",
    alignItems: "center",
  },
  imagePlaceholderText: { fontSize: 22 },
  info: { flex: 1 },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 3,
    lineHeight: 19,
  },
  author: { fontSize: 12.5, color: "#666", marginBottom: 2 },
  date: { fontSize: 11.5, color: "#aaa", marginBottom: 5 },
  starsRow: { flexDirection: "row", alignItems: "center" },
  starOn: { color: "#FFB800", fontSize: 12, marginRight: 1 },
  starOff: { color: "#e0e0e0", fontSize: 12, marginRight: 1 },
  ratingValue: { fontSize: 11.5, color: "#888", marginLeft: 4, fontWeight: "600" },
  arrow: { fontSize: 24, color: "#ccc", paddingLeft: 8 },
});