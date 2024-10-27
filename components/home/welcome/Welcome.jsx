import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";

import styles from "./welcome.style";
import { COLORS, FONT, icons, SIZES } from "../../../constants";

const jobTypes = ["Full-time", "Part-time", "Contractor"];

const Welcome = ({ userDetails, isDarkMode }) => {
  const router = useRouter();
  const [activeJobType, setActiveJobType] = useState("Full-time");
  console.log("userDetails", userDetails?.userName);
  return (
    <View>
      <View style={styles.container}>
        <Text
          style={[
            styles.userName,
            {
              color: isDarkMode ? COLORS.darkText : COLORS.secondary,
              marginVertical: SIZES.small,
              fontFamily: FONT.regular,
              fontSize: SIZES.large,
            },
          ]}
        >
          Hello {userDetails?.userName}!
        </Text>
        <Text
          style={[
            styles.welcomeMessage,
            {
              fontFamily: FONT.bold,
              fontSize: SIZES.xLarge,
              color: isDarkMode ? COLORS.darkText : COLORS.primary,
              marginTop: 2,
            },
          ]}
        >
          Find your perfect meditation
        </Text>
      </View>
    </View>
  );
};

export default Welcome;
