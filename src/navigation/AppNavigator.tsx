import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import DetailsScreen from "../screens/DetailsScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import { Book } from "../types/book.types";
import { TouchableOpacity, Text, View } from "react-native";
import { useThemeMode } from "../context/ThemeContext";

export type RootStackParamList = {
  Home: undefined;
  Details: { book: Book };
  Favorites: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { isDark, toggleTheme } = useThemeMode();

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: "BookExplorer",
            headerRight: () => (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <TouchableOpacity
                  onPress={toggleTheme}
                  style={{ marginRight: 12 }}
                >
                  <Text style={{ fontSize: 18 }}>
                    {isDark ? "☀️" : "🌙"}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => navigation.navigate("Favorites")}
                >
                  <Text
                    style={{
                      color: "#1ABC9C",
                      fontWeight: "600",
                      fontSize: 14,
                      marginRight: 4,
                    }}
                  >
                    Favorites
                  </Text>
                </TouchableOpacity>
              </View>
            ),
          })}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Favorites" component={FavoritesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}