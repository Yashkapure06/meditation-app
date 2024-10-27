import { View, Text, TouchableOpacity, Image, Linking } from "react-native";

import styles from "./footer.style";
import { COLORS, icons } from "../../../constants";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Footer = ({ data, isDarkMode }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    checkIfFavorite();
  }, []);

  const checkIfFavorite = async () => {
    try {
      const favorites = await AsyncStorage.getItem("favorites");
      const favoritesArray = favorites ? JSON.parse(favorites) : [];
      const isFav = favoritesArray.some((item) => item.id === data.id);
      setIsFavorite(isFav);
    } catch (error) {
      console.error("Failed to fetch favorites", error);
    }
  };
  const handleFavoriteToggle = async () => {
    try {
      let favorites = await AsyncStorage.getItem("favorites");
      favorites = favorites ? JSON.parse(favorites) : [];

      const updatedFavorites = isFavorite
        ? favorites.filter((item) => item.id !== data.id)
        : [...favorites, data];

      await AsyncStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error("Failed to update favorites", error);
    }
  };
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? COLORS.lightText : COLORS.lightWhite },
      ]}
    >
      <TouchableOpacity style={styles.likeBtn}>
        <Image
          source={isFavorite ? icons.heartFilled : icons.heartOutline}
          resizeMode="contain"
          style={[
            styles.likeBtnImage,
            { tintColor: isFavorite ? "red" : "#F37453" },
          ]}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.applyBtn} onPress={handleFavoriteToggle}>
        <Text style={styles.applyBtnText}>
          {" "}
          {isFavorite ? "Remove from favorites" : "Add to favorites"}{" "}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Footer;
