import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Book } from "../types/book.types";
import { useFavorites } from "../context/FavoritesContext";

interface Props {
  book: Book;
  onPress: () => void;
}

export default function BookCard({ book, onPress }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(book.id);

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

      <View style={styles.rightColumn}>
        <TouchableOpacity
          onPress={() => toggleFavorite(book)}
          style={styles.heartButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={favorite ? styles.heartFilled : styles.heartOutline}>
            {favorite ? "♥" : "♡"}
          </Text>
        </TouchableOpacity>
        <Text style={styles.arrow}>›</Text>
      </View>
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
  ratingValue: {
    fontSize: 11.5,
    color: "#888",
    marginLeft: 4,
    fontWeight: "600",
  },
  rightColumn: {
    alignItems: "center",
    justifyContent: "space-between",
    height: 60,
    paddingLeft: 6,
    marginRight: 8,
  },
  heartButton: {
    marginBottom: 4,
    backgroundColor: "#ffe6e6",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderWidth: 0,
  },
  heartOutline: {
    fontSize: 20,
    fontWeight: "700",
    color: "#e53935",
  },
  heartFilled: {
    fontSize: 20,
    fontWeight: "700",
    color: "#e53935",
  },
  arrow: { fontSize: 22, color: "#b0b0b0" },
});