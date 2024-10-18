import { Text, SafeAreaView } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { COLORS } from "../../constants";

const Settings = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: COLORS.lightWhite },
          headerShadowVisible: false,
          headerTitle: "Main Settings",
        }}
      />

      <Text>Need to add more settings.....</Text>
    </SafeAreaView>
  );
};

export default Settings;
