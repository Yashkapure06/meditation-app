import React from "react";
import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

import styles from "./favourites.style";
import { COLORS } from "../../../constants";
import DailyMeditationCard from "../../common/cards/dailymeditation/DailyMeditationCard";
import useFetch from "../../../hook/useFetch";

const AllFavourites = ({ favorites, isLoading }) => {
  const router = useRouter();
  const { error } = useFetch();

  return (
    <View style={styles.container}>
      <View style={styles.cardsContainer}>
        {isLoading ? (
          <ActivityIndicator size="large" color={COLORS.primary} />
        ) : error ? (
          <Text>Something went wrong</Text>
        ) : favorites?.length === 0 ? (
          <Text
            style={[styles.headerTitle, { textAlign: "center", marginTop: 20 }]}
          >
            No favorite items found.
          </Text>
        ) : (
          favorites?.map((meditation) => (
            <DailyMeditationCard
              meditation={meditation}
              key={`meditation-${meditation.id}`}
              handleNavigate={() =>
                router.push(`/meditation-details/${meditation.id}`)
              }
            />
          ))
        )}
      </View>
    </View>
  );
};

export default AllFavourites;
