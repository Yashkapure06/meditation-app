import React, { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const Signup = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    // Perform your signup logic here (e.g., API call)
    // After successful signup, save the user details in AsyncStorage

    const userDetails = { userName, email, token: "sample-token" };
    await AsyncStorage.setItem("userDetails", JSON.stringify(userDetails));

    // Navigate to Home
    router.push("/home");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Signup Screen</Text>
      <TextInput
        placeholder="Username"
        value={userName}
        onChangeText={setUserName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />
      <TextInput
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }}
      />
      <Button title="Sign Up" onPress={handleSignup} />
    </View>
  );
};

export default Signup;
