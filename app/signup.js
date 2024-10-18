import React, { useState } from "react";
import { View, SafeAreaView, Button, Image, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useRouter } from "expo-router";
import { COLORS, icons, SHADOWS } from "../constants";
import { Form, ScreenHeaderBtn } from "../components";

const SignUp = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    // Check if any fields are empty
    if (!userName || !email || !password) {
      Alert.alert("Validation Error", "Please fill in all fields.");
      return; // Stop further execution if validation fails
    }

    // If all fields are filled, perform login logic
    const userDetails = { userName, email, token: "sample-token" };
    await AsyncStorage.setItem("userDetails", JSON.stringify(userDetails));
    console.log("User logged in:", userDetails);

    // Navigate to Home
    router.push("/home");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: COLORS.lightWhite },
          headerShadowVisible: false,
          headerLeft: () => (
            <ScreenHeaderBtn
              iconUrl={icons.menu}
              dimension="60%"
              style={{ transform: [{ rotate: "180deg" }] }}
            />
          ),
          headerTitle: "",
        }}
      />
      <View style={{ padding: 20 }}>
        <View
          style={{
            padding: 20,
            marginLeft: "auto",
            marginRight: "auto",
            backgroundColor: "#f0f0f0",
            borderRadius: 50,
            height: 90,
            ...SHADOWS.medium,
            shadowColor: COLORS.white,
          }}
        >
          <Image
            source={icons.menu}
            style={{
              width: 50,
              height: 50,
              marginBottom: 20,
              transform: [{ rotate: "180deg" }],
            }}
          />
        </View>

        {/* Pass all necessary props to the Form component */}
        <Form
          userName={userName}
          setUserName={setUserName}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          handleLogin={handleLogin}
          isLogin={false}
        />
        {/* <Button title="Sign Up" onPress={() => router.push("/signup")} /> */}
      </View>
    </SafeAreaView>
  );
};

export default SignUp;
