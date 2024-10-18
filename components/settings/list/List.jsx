import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./list.style";
import { Image } from "react-native";
import { useRouter } from "expo-router";
import { icons } from "../../../constants";
const List = ({ handleLogout }) => {
  const router = useRouter();
  const settings = [
    {
      id: 1,
      title: "Settings",
      icon: "https://cdn-icons-png.flaticon.com/512/126/126472.png",
      target: "Mental Health",
      route: "settings",
    },
    {
      id: 2,
      title: "My Favoutites",
      icon: "https://cdn-icons-png.flaticon.com/512/2932/2932360.png",
      target: "Mental Health",
      route: "favourites",
    },
    {
      id: 3,
      title: "Daily Reminders",
      icon: "https://cdn-icons-png.flaticon.com/512/109/109613.png",
      target: "Mental Health",
      route: "dailyreminders",
    },
  ];
  return (
    <>
      {settings.map((setting) => (
        <TouchableOpacity
          key={setting.id}
          style={styles.container}
          onPress={() => router.push(`/settings/${setting.route}`)}
        >
          <View style={styles.logoContainer}>
            <Image
              source={{
                uri: setting.icon,
              }}
              resizeMode="cover"
              style={styles.logImage}
            />
          </View>

          <View style={styles.textContainer}>
            <Text style={styles.meditationName} numberOfLines={1}>
              {setting?.title}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.containerlogout} onPress={handleLogout}>
        <View style={styles.logoContainer}>
          <Image
            source={icons.left}
            resizeMode="cover"
            style={styles.logImage}
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.meditationName} numberOfLines={1}>
            Logout
          </Text>
        </View>
      </TouchableOpacity>
    </>
  );
};

export default List;
