import React from "react";
import { SafeAreaView, Text, View } from "react-native";
import { COLORS, SIZES } from "../constants";
import { Stack } from "expo-router";
import { ScrollView } from "react-native";
import { List, SettingHeader } from "../components";

const Settings = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: COLORS.lightWhite },
          headerShadowVisible: false,

          headerTitle: "Settings",
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            flex: 1,
            padding: SIZES.medium,
          }}
        >
          <SettingHeader />
          <List />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Settings;
