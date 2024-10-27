import React from "react";
import { View, Text, Image } from "react-native";

import styles from "./company.style";
import { COLORS, icons } from "../../../constants";

const Company = ({
  isDarkMode,
  companyLogo,
  meditationTitle,
  duration,
  target,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <Image
          source={{
            uri: companyLogo,
          }}
          resizeMode="cover"
          style={styles.logoImage}
        />
      </View>

      <View style={[styles.meditationTitleBox]}>
        <Text
          style={[
            styles.meditationTitle,
            {
              color: isDarkMode ? COLORS.darkText : COLORS.primary,
            },
          ]}
        >
          {meditationTitle}
        </Text>
      </View>

      <View style={styles.companyInfoBox}>
        <Text
          style={[
            styles.companyName,
            {
              color: isDarkMode ? COLORS.darkText : COLORS.primary,
            },
          ]}
        >
          {target} /{" "}
        </Text>
        <View style={styles.durationBox}>
          <Image
            source={"https://cdn-icons-png.flaticon.com/512/109/109613.png"}
            resizeMode="cover"
            style={
              ([styles.durationImage],
              {
                backgroundColor: isDarkMode
                  ? COLORS.darkBackground
                  : COLORS.lightWhite,
              })
            }
          />

          <Text style={styles.durationName}>{duration}</Text>
        </View>
      </View>
    </View>
  );
};

export default Company;
