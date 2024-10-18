import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./reminder.style"; // Ensure you have the styles defined here
import { Image } from "react-native";
import { useRouter } from "expo-router";
import { icons } from "../../../constants";

const Reminder = ({ item, deleteReminder }) => {
  const router = useRouter(); // Assuming you need the router for navigation
  const randomNumber = Math.floor(Math.random() * 1000);
  return (
    <TouchableOpacity
      key={randomNumber + 1 + randomNumber}
      style={styles.container} // Using the same container style as your TouchableOpacity example
      //   onPress={() => router.push(`/reminder/${item.id}`)} // Assuming you want to navigate to a detail page
    >
      <View style={styles.logoContainer}>
        <Image
          source={icons.clock}
          resizeMode="cover"
          style={styles.logImage}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.meditationName} numberOfLines={1}>
          {item.description}
        </Text>
        <Text style={styles.meditationName} numberOfLines={1}>
          {item.date}
        </Text>
        <Text style={styles.meditationName} numberOfLines={1}>
          {item.time}
        </Text>
      </View>

      {/* Delete Button */}
      <TouchableOpacity
        onPress={() => deleteReminder(item.id, item.notificationId)}
        style={styles.deleteButton}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default Reminder;
