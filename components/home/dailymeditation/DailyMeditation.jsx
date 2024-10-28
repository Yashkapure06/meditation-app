import React from "react";
import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

import styles from "./dailymeditation.style";
import { COLORS } from "../../../constants";
import DailyMeditationCard from "../../common/cards/dailymeditation/DailyMeditationCard";
import useFetch from "../../../hook/useFetch";

const DailyMeditation = ({ isDarkMode }) => {
  const router = useRouter();
  const { isLoading, error, bestMeditations } = useFetch("search", {
    query: "",
    num_pages: "1",
  });
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          style={[
            styles.headerTitle,
            {
              color: isDarkMode ? COLORS.darkText : COLORS.primary,
            },
          ]}
        >
          Daily Meditation
        </Text>
        <TouchableOpacity></TouchableOpacity>
      </View>

      <View style={styles.cardsContainer}>
        {isLoading ? (
          <ActivityIndicator size="large" color={COLORS.primary} />
        ) : error ? (
          <Text>Something went wrong</Text>
        ) : (
          bestMeditations?.map((meditation) => (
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

export default DailyMeditation;
