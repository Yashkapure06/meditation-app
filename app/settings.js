import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, View } from "react-native";
import { COLORS, SIZES } from "../constants";
import { router, Stack, useRouter } from "expo-router";
import { ScrollView } from "react-native";
import { List, SettingHeader } from "../components";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Settings = () => {
  const router = useRouter();
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    loadUserDetails();
  }, []);

  const loadUserDetails = async () => {
    const user = await AsyncStorage.getItem("userDetails");
    console.log("user", user);
    setUserDetails(user);
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userDetails");
    router.push("/login");
  };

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
          <SettingHeader
            userDetails={userDetails ? JSON.parse(userDetails) : null}
          />
          <List handleLogout={handleLogout} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Settings;
