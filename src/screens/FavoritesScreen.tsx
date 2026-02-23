import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useFavorites } from "../context/FavoritesContext";
import { useThemeMode } from "../context/ThemeContext";
import BookCard from "../components/BookCard";

type Props = NativeStackScreenProps<RootStackParamList, "Favorites">;

export default function FavoritesScreen({ navigation }: Props) {
  const { favorites, loading } = useFavorites();
  const { isDark } = useThemeMode();

  return (
    <SafeAreaView style={[styles.safe, isDark && styles.safeDark]}>
      <View style={[styles.container, isDark && styles.containerDark]}>
        {loading ? (
          <Text style={styles.statusText}>Loading favorites...</Text>
        ) : favorites.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>♡</Text>
            <Text style={[styles.emptyText, isDark && styles.titleDark]}>
              You don't have any favorite books yet.
            </Text>
            <Text style={[styles.emptySubText, isDark && styles.mutedText]}>
              Tap the heart icon on a book to add it here.
            </Text>
          </View>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <BookCard
                book={item}
                onPress={() => navigation.navigate("Details", { book: item })}
              />
            )}
          />
        )}
      </View>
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
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  containerDark: {
    backgroundColor: "#000000",
  },
  list: {
    paddingTop: 8,
  },
  statusText: {
    marginTop: 24,
    textAlign: "center",
    color: "#666666",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
    textAlign: "center",
  },
  emptySubText: {
    fontSize: 13,
    color: "#777777",
    textAlign: "center",
  },
  titleDark: {
    color: "#ffffff",
  },
  mutedText: {
    color: "#aaaaaa",
  },
});

