import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Button,
  Platform,
} from "react-native";
import { Stack } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Calendar } from "react-native-calendars";
import * as Notifications from "expo-notifications";
import DateTimePicker from "@react-native-community/datetimepicker";
import { COLORS, SIZES } from "../../constants";
import { Reminder } from "../../components";

const DailyReminders = () => {
  const [reminders, setReminders] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null); // Track the selected date
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);

  // Notification setup
  const setupNotifications = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== "granted") {
      alert("Please enable notifications");
    }

    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  };

  useEffect(() => {
    setupNotifications();
    loadAllReminders(); // Load all reminders on screen load
  }, []);

  const loadAllReminders = async () => {
    try {
      const storedReminders = await AsyncStorage.getItem("reminders");
      const parsedReminders = storedReminders
        ? JSON.parse(storedReminders)
        : [];
      setReminders(parsedReminders);
    } catch (error) {
      console.error("Failed to load reminders", error);
    }
  };

  const scheduleNotification = async (reminder) => {
    const trigger = new Date(reminder.triggerDate); // Use the full trigger date
    console.log("Trigger Date", trigger);
    try {
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Reminder",
          body: reminder.description,
        },
        trigger: { date: trigger }, // Ensure proper date & time for the trigger
      });
      console.log("Scheduled notification with ID:", notificationId);

      return notificationId;
    } catch (error) {
      console.error("Failed to schedule notification", error);
      return null;
    }
  };

  const handleAddReminder = async () => {
    try {
      // Check if date and time are selected
      if (!selectedDate) {
        alert("Please select a date.");
        return;
      }

      if (!selectedTime) {
        alert("Please select a time.");
        return;
      }

      // Create a trigger date by combining selected date and time
      const triggerDate = new Date(selectedDate);
      triggerDate.setHours(
        selectedTime.getHours(),
        selectedTime.getMinutes(),
        0,
        0
      ); // Set hours, minutes, seconds, and milliseconds

      const newReminder = {
        id: Date.now(),
        date: selectedDate, // Already in YYYY-MM-DD format from Calendar
        time: triggerDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }), // Get time in HH:mm format
        description: "Hey Yash, Lets Start your workout!", // Adjust this as needed
        triggerDate: triggerDate.toISOString(), // Store the full date and time for the trigger
      };

      // Schedule the notification
      const notificationId = await scheduleNotification(newReminder);

      if (notificationId) {
        newReminder.notificationId = notificationId;

        // Save the reminder to AsyncStorage
        let storedReminders = await AsyncStorage.getItem("reminders");
        storedReminders = storedReminders ? JSON.parse(storedReminders) : [];
        storedReminders.push(newReminder);
        await AsyncStorage.setItem(
          "reminders",
          JSON.stringify(storedReminders)
        );

        // Reload reminders to reflect changes
        loadAllReminders();
      }
    } catch (error) {
      console.error("Failed to add reminder", error);
    }
  };

  const deleteReminder = async (id, notificationId) => {
    if (!notificationId) {
      console.error("Invalid notification ID. Cannot delete notification.");
      return;
    }

    try {
      let storedReminders = await AsyncStorage.getItem("reminders");
      storedReminders = storedReminders ? JSON.parse(storedReminders) : [];
      const updatedReminders = storedReminders.filter(
        (reminder) => reminder.id !== id
      );
      await AsyncStorage.setItem("reminders", JSON.stringify(updatedReminders));
      loadAllReminders();

      // Cancel the scheduled notification using the notification ID
      await Notifications.cancelScheduledNotificationAsync(notificationId);
    } catch (error) {
      console.error("Failed to delete reminder", error);
    }
  };

  const renderReminderItem = (item) => (
    <Reminder item={item || null} deleteReminder={deleteReminder} />
  );

  const handleTimeSelection = (event, selected) => {
    if (event.type === "set" && selected) {
      // Update state with the selected time
      const currentTime = selected;
      setSelectedTime(currentTime);
      setShowTimePicker(false);
    } else {
      setShowTimePicker(false);
    }
  };

  const handleDateSelection = (day) => {
    setSelectedDate(day.dateString); // Store the selected date
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: COLORS.lightWhite },
          headerShadowVisible: false,
          headerTitle: "Daily Reminders",
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ flex: 1, padding: SIZES.medium }}>
          {/* Calendar */}
          <Calendar
            onDayPress={handleDateSelection} // Select a date from the calendar
            markedDates={
              selectedDate
                ? { [selectedDate]: { selected: true, selectedColor: "blue" } }
                : {}
            }
          />

          {/* Time Picker Button */}
          <Button title="Select Time" onPress={() => setShowTimePicker(true)} />

          {showTimePicker && (
            <DateTimePicker
              value={selectedTime}
              mode="time"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              is24Hour={true}
              onChange={handleTimeSelection}
            />
          )}

          {/* Display Selected Date and Time */}
          <Text style={{ marginVertical: 10, fontSize: 18 }}>
            Selected Date: {selectedDate || "None"}
          </Text>
          <Text style={{ marginVertical: 10, fontSize: 18 }}>
            Selected Time:{" "}
            {selectedTime.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>

          {/* Reminder List */}
          <Text style={{ marginVertical: 10, fontSize: 18 }}>
            All Reminders:
          </Text>

          {reminders.length > 0 ? (
            reminders.map(renderReminderItem)
          ) : (
            <Text>No reminders added yet.</Text>
          )}

          {/* Add Reminder Button */}
          <TouchableOpacity
            onPress={() =>
              handleAddReminder({
                description: "Sample reminder", // Placeholder description
              })
            }
            style={{
              padding: 10,
              backgroundColor: COLORS.primary,
              borderRadius: 5,
              marginTop: 20,
            }}
          >
            <Text style={{ color: "#fff", textAlign: "center" }}>
              Add Reminder
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DailyReminders;
