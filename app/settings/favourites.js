import React, { useEffect, useState } from "react";
import { SafeAreaView, ScrollView } from "react-native";
import { COLORS, icons, SIZES } from "../../constants";
import { Stack, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AllFavourites, ScreenHeaderBtn } from "../../components";
import useFetch from "../../hook/useFetch";
import { useTheme } from "../../context/ThemeContext";

const Favourites = () => {
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";
  const router = useRouter();
  const [favorites, setFavorites] = useState([]);
  const { isLoading } = useFetch();
  useEffect(() => {
    loadFavorites();
  }, []);
  const loadFavorites = async () => {
    try {
      const storedFavorites = await AsyncStorage.getItem("favorites");
      const favoritesArray = storedFavorites ? JSON.parse(storedFavorites) : [];
      setFavorites(favoritesArray);
    } catch (error) {
      console.error("Failed to load favorites", error);
    }
  };
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: isDarkMode ? COLORS.darkBackground : COLORS.lightWhite,
      }}
    >
      <Stack.Screen
        options={{
          headerStyle: {
            backgroundColor: isDarkMode
              ? COLORS.darkBackground
              : COLORS.lightWhite,
          },
          headerTintColor: isDarkMode ? COLORS.darkText : COLORS.lightText,
          headerShadowVisible: false,
          headerTitle: "My Favourites",
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <AllFavourites favorites={favorites} isLoading={isLoading} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Favourites;
