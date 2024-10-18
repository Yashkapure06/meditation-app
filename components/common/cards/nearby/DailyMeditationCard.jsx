import { View, Text, TouchableOpacity, Image } from "react-native";

import styles from "./dailymeditationcard.style";

const DailyMeditationCard = ({ meditation, handleNavigate }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={handleNavigate}>
      <TouchableOpacity style={styles.logoContainer}>
        <Image
          source={{
            uri: meditation.image,
          }}
          resizeMode="cover"
          style={styles.logImage}
        />
      </TouchableOpacity>

      <View style={styles.textContainer}>
        <Text style={styles.meditationName} numberOfLines={1}>
          {meditation?.title}
        </Text>

        <Text style={styles.jobType}>{meditation?.target}</Text>
        <Text style={styles.jobType}>{meditation?.duration}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default DailyMeditationCard;
