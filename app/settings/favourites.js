import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import { COLORS, icons, SIZES } from "../../constants";
import { Stack, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AllFavourites, ScreenHeaderBtn } from "../../components";
import useFetch from "../../hook/useFetch";

const Favourites = () => {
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
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: COLORS.lightWhite },
          headerShadowVisible: false,
          headerLeft: () => (
            <ScreenHeaderBtn
              iconUrl={icons.left}
              dimension="60%"
              handlePress={() => {
                router.back();
              }}
            />
          ),
          headerTitle: "My Favourites",
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <AllFavourites favorites={favorites} isLoading={isLoading} />
        {/* <View
          style={{
            flex: 1,
            padding: SIZES.medium,
          }}
        >
          {favorites.length > 0 ? (
            <FlatList
              data={favorites}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderFavoriteItem}
            />
          ) : (
            <Text>No favorite items found.</Text>
          )}
        </View> */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Favourites;
