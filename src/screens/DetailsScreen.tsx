import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useThemeMode } from "../context/ThemeContext";

type Props = NativeStackScreenProps<RootStackParamList, "Details">;

export default function DetailsScreen({ route, navigation }: Props) {
  const { book } = route.params;
  const mainAuthor = book.authors?.[0];
  const { isDark } = useThemeMode();

  return (
    <SafeAreaView style={[styles.safe, isDark && styles.safeDark]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={isDark ? "#000000" : "#ffffff"}
      />

      {/* Header */}
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Text style={[styles.headerIcon, isDark && styles.headerIconDark]}>
            ←
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerBtn}>
          <Text style={[styles.headerIcon, isDark && styles.headerIconDark]}>
            ⌕
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={[styles.container, isDark && styles.containerDark]}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Book Cover — centered, fixed size */}
        <View style={styles.coverWrapper}>
          {book.thumbnail ? (
            <Image source={{ uri: book.thumbnail }} style={styles.cover} />
          ) : (
            <View style={styles.coverPlaceholder} />
          )}
        </View>

        {/* Title / Author / Published */}
        <View style={styles.headerBlock}>
          <Text style={[styles.title, isDark && styles.titleDark]}>
            {book.title}
          </Text>
          {mainAuthor && (
            <Text style={[styles.author, isDark && styles.mutedText]}>
              {mainAuthor}
            </Text>
          )}
          {!!book.publishedDate && (
            <Text style={[styles.published, isDark && styles.mutedText]}>
              Published in {book.publishedDate}
            </Text>
          )}

          {/* Rating */}
          <View style={styles.ratingRow}>
            <View style={styles.starsRow}>
              {Array.from({ length: 5 }).map((_, index) => {
                const rating = book.averageRating ?? 4;
                const filled = index < Math.round(rating);
                return (
                  <Text
                    key={index}
                    style={[styles.star, filled ? styles.starFilled : styles.starEmpty]}
                  >
                    ★
                  </Text>
                );
              })}
            </View>
            <Text style={styles.ratingValue}>{(book.averageRating ?? 4).toFixed(1)}</Text>
            <Text style={styles.reviewCount}>  (350 reviews)</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* About the Author */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDark && styles.titleDark]}>
            About the author
          </Text>
          <Text style={[styles.sectionBody, isDark && styles.bodyDark]}>
            {mainAuthor
              ? `${mainAuthor} was an author best known for "${book.title}". Before its publication, ${mainAuthor.split(" ")[0]} published several short stories in literary magazines.`
              : "Information about the author is not available."}
          </Text>
        </View>

        {/* Overview */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDark && styles.titleDark]}>
            Overview
          </Text>
          <Text style={[styles.sectionBody, isDark && styles.bodyDark]}>
            {book.description || "No overview is available for this book."}
          </Text>
        </View>

        {/* CTA Button */}
        <TouchableOpacity activeOpacity={0.85} style={styles.readButton}>
          <Text style={styles.readButtonText}>✓  Book Read</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  safeDark: {
    backgroundColor: "#000000",
  },

  /* ── Header ── */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#ffffff",
  },
  headerDark: {
    backgroundColor: "#000000",
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  headerIcon: {
    fontSize: 22,
    color: "#222222",
  },
  headerIconDark: {
    color: "#ffffff",
  },

  /* ── Scroll ── */
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  containerDark: {
    backgroundColor: "#000000",
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  /* ── Cover ── */
  coverWrapper: {
    alignItems: "center",
    marginBottom: 20,
  },
  cover: {
    width: 180,
    height: 240,
    borderRadius: 10,
    // subtle shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 8,
  },
  coverPlaceholder: {
    width: 180,
    height: 240,
    borderRadius: 10,
    backgroundColor: "#e0e0e0",
  },

  /* ── Title block ── */
  headerBlock: {
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    color: "#1a1a1a",
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  titleDark: {
    color: "#ffffff",
  },
  author: {
    fontSize: 15,
    color: "#555555",
    marginBottom: 2,
  },
  published: {
    fontSize: 13,
    color: "#888888",
    marginBottom: 10,
  },

  /* ── Rating ── */
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  starsRow: {
    flexDirection: "row",
    marginRight: 6,
  },
  star: {
    fontSize: 17,
    marginRight: 1,
  },
  starFilled: {
    color: "#FFB800",
  },
  starEmpty: {
    color: "#E0E0E0",
  },
  ratingValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333333",
  },
  reviewCount: {
    fontSize: 13,
    color: "#888888",
  },

  /* ── Divider ── */
  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginBottom: 20,
  },

  /* ── Sections ── */
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  sectionBody: {
    fontSize: 13.5,
    color: "#555555",
    lineHeight: 21,
    textAlign: "justify",
  },
  bodyDark: {
    color: "#dddddd",
  },
  mutedText: {
    color: "#aaaaaa",
  },

  /* ── CTA ── */
  readButton: {
    marginTop: 8,
    backgroundColor: "#1ABC9C",
    borderRadius: 30,
    paddingVertical: 15,
    alignItems: "center",
    shadowColor: "#1ABC9C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  readButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.5,
  },
});