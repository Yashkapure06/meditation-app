import { useState } from "react";
import { View, Text } from "react-native";

import styles from "./settingheader.style";
import { COLORS, FONT, SIZES } from "../../../constants";

const jobTypes = ["Full-time", "Part-time", "Contractor"];

const SettingHeader = ({ userDetails, isDarkMode }) => {
  return (
    <View>
      <View style={styles.container}>
        {userDetails && (
          <Text
            style={{
              color: isDarkMode ? COLORS.darkText : COLORS.secondary,
              marginVertical: SIZES.small,
              fontFamily: FONT.regular,
              fontSize: SIZES.large,
            }}
          >
            Hello {userDetails.userName}!
          </Text>
        )}
        <Text
          style={{
            fontFamily: FONT.bold,
            fontSize: SIZES.xLarge,
            color: isDarkMode ? COLORS.darkText : COLORS.primary,
            marginTop: 2,
          }}
        >
          Would you like to change any settings?
        </Text>
      </View>
    </View>
  );
};

export default SettingHeader;
