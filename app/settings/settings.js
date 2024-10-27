import { Text, SafeAreaView } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { COLORS, SHADOWS, SIZES } from "../../constants";
import { useTheme } from "../../context/ThemeContext";
import { Switch, View } from "react-native";
import { TouchableOpacity } from "react-native";

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: isDarkMode ? COLORS.darkBackground : COLORS.lightWhite,
      }}
    >
      <Stack.Screen
        options={{
          headerStyle: {
            backgroundColor: isDarkMode
              ? COLORS.darkBackground
              : COLORS.lightWhite,
          },
          headerTintColor: isDarkMode ? COLORS.darkText : COLORS.lightText,
          headerShadowVisible: false,
          headerTitle: "Main Settings",
        }}
      />
      <View
        style={{
          justifyContent: "space-between",
          padding: SIZES.medium,
          borderRadius: SIZES.small,
          backgroundColor: isDarkMode
            ? COLORS.lightWhite
            : COLORS.darkBackground,
          ...SHADOWS.medium,
          shadowColor: COLORS.white,
          marginVertical: SIZES.medium,
          marginHorizontal: SIZES.medium,
        }}
      >
        <View
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexDirection: "row",
          }}
        >
          <Text
            style={{
              color: isDarkMode ? COLORS.lightText : COLORS.darkText,
              fontSize: SIZES.medium,
              fontFamily: "DMBold",
              marginHorizontal: SIZES.medium,
              marginVertical: SIZES.small,
            }}
          >
            {isDarkMode ? "Dark Mode" : "Light Mode"}
          </Text>

          <Switch
            trackColor={{ false: COLORS.darkText, true: COLORS.lightText }}
            value={isDarkMode}
            onValueChange={toggleTheme}
          />
        </View>
      </View>
      {/* <Text>Need to add more settings.....</Text> */}
      {/* i want to add a theme changer dark adn white */}
    </SafeAreaView>
  );
};

export default Settings;
