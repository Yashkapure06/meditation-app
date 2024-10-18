import React from "react";
import { View, Text, Image } from "react-native";

import styles from "./company.style";
import { icons } from "../../../constants";

const Company = ({ companyLogo, meditationTitle, duration, target }) => {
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

      <View style={styles.meditationTitleBox}>
        <Text style={styles.meditationTitle}>{meditationTitle}</Text>
      </View>

      <View style={styles.companyInfoBox}>
        <Text style={styles.companyName}>{target} / </Text>
        <View style={styles.durationBox}>
          <Image
            source={"https://cdn-icons-png.flaticon.com/512/109/109613.png"}
            resizeMode="cover"
            style={styles.durationImage}
          />

          <Text style={styles.durationName}>{duration}</Text>
        </View>
      </View>
    </View>
  );
};

export default Company;
