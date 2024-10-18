import { View, Text, TextInput, Button } from "react-native";
import React from "react";
import styles from "./form.style";
import { TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
const Form = ({
  userName,
  setUserName,
  email,
  setEmail,
  password,
  setPassword,
  handleLogin,
  isLogin,
}) => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchWrapper}>
          <TextInput
            style={styles.searchInput}
            value={userName}
            onChangeText={setUserName}
            placeholder="UserName"
          />
        </View>
        <View style={styles.searchWrapper}>
          <TextInput
            style={styles.searchInput}
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
          />
        </View>
        <View style={styles.searchWrapper}>
          <TextInput
            style={styles.searchInput}
            value={password}
            secureTextEntry={true}
            asd
            onChangeText={setPassword}
            placeholder="Password"
          />
        </View>
        <TouchableOpacity style={styles.searchBtn} onPress={handleLogin}>
          <Text style={styles.searchBtnText}>
            {isLogin ? "Login" : "Sign Up"}
          </Text>
        </TouchableOpacity>
        {/* add text saying dont have account? Sign Up */}

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            margin: 5,
          }}
        >
          <Text
            style={{
              textAlign: "center",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "row",
              margin: 5,
              padding: 5,
            }}
          >
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </Text>
          <TouchableOpacity
            onPress={() => router.push(isLogin ? "/signup" : "/login")}
            style={{
              backgroundColor: "#fff",
              borderRadius: 5,
              padding: 5,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                marginTop: 5,
              }}
            >
              <Text
                style={{
                  color: "blue",
                }}
              >
                {isLogin ? "Sign Up" : "Login"}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Form;
