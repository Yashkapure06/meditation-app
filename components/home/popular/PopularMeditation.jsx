import { useState } from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from "react-native";

import styles from "./popularmeditation.style";
import { COLORS, SIZES } from "../../../constants";
import PopularMeditationCard from "../../common/cards/popular/PopularMeditationCard";
import useFetch from "../../../hook/useFetch";

const PopularMeditation = ({ isDarkMode }) => {
  const router = useRouter();
  const { data, isLoading, error } = useFetch("search", {
    query: "React developer",
    num_pages: "1",
  });

  const [selectedMeditation, setselectedMeditation] = useState();

  const handleCardPress = (item) => {
    router.push(`/meditation-details/${item.id}`);
    setselectedMeditation(item.id);
  };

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
          Popular Meditations
        </Text>
        <TouchableOpacity></TouchableOpacity>
      </View>

      <View style={styles.cardsContainer}>
        {isLoading ? (
          <ActivityIndicator size="large" color={COLORS.primary} />
        ) : error ? (
          <Text>Something went wrong</Text>
        ) : (
          <FlatList
            data={data}
            key={data.id}
            renderItem={({ item }) => (
              <PopularMeditationCard
                item={item}
                selectedMeditation={selectedMeditation}
                handleCardPress={handleCardPress}
              />
            )}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ columnGap: SIZES.medium }}
            horizontal
          />
        )}
      </View>
    </View>
  );
};

export default PopularMeditation;
