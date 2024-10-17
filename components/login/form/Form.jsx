import { View, Text, TextInput, Button } from "react-native";
import React from "react";
import styles from "./form.style";
import { TouchableOpacity } from "react-native";
const Form = ({
  userName,
  setUserName,
  email,
  setEmail,
  password,
  setPassword,
  handleLogin,
}) => {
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
            type="password"
            onChangeText={setPassword}
            placeholder="Password"
          />
        </View>

        <TouchableOpacity style={styles.searchBtn} onPress={handleLogin}>
          <Text style={styles.searchBtnText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Form;
