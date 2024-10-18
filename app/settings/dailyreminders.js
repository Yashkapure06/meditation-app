import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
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
  // TODO: NEED TO IMPLEMENT FIREBASE NOTIFICATIONS

  const [reminders, setReminders] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [userDetails, setUserDetails] = useState(null);

  // notification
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

  useEffect(() => {}, []);

  const loadUserDetails = async () => {
    const user = await AsyncStorage.getItem("userDetails");
    console.log("user", user);
    setUserDetails(user);
  };

  useEffect(() => {
    setupNotifications();
    loadAllReminders();
    loadUserDetails();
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
    const trigger = new Date(reminder.triggerDate);
    try {
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Reminder",
          body: reminder.description,
        },
        trigger: { date: trigger },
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
      if (!selectedDate) {
        alert("Please select a date.");
        return;
      }

      if (!selectedTime) {
        alert("Please select a time.");
        return;
      }

      const triggerDate = new Date(selectedDate);
      triggerDate.setHours(
        selectedTime.getHours(),
        selectedTime.getMinutes(),
        0,
        0
      );

      const newReminder = {
        id: Date.now(),
        date: selectedDate,
        time: triggerDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
        description: `Hey ${userDetails.userName}, it's time for your daily meditation!`,
        triggerDate: triggerDate.toISOString(),
      };

      // Schedule the notification
      const notificationId = await scheduleNotification(newReminder);

      if (notificationId) {
        newReminder.notificationId = notificationId;

        let storedReminders = await AsyncStorage.getItem("reminders");
        storedReminders = storedReminders ? JSON.parse(storedReminders) : [];
        storedReminders.push(newReminder);
        await AsyncStorage.setItem(
          "reminders",
          JSON.stringify(storedReminders)
        );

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
      const currentTime = selected;
      setSelectedTime(currentTime);
      setShowTimePicker(false);
    } else {
      setShowTimePicker(false);
    }
  };

  const handleDateSelection = (day) => {
    setSelectedDate(day.dateString);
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
          <Calendar
            onDayPress={handleDateSelection}
            markedDates={
              selectedDate
                ? { [selectedDate]: { selected: true, selectedColor: "blue" } }
                : {}
            }
          />

          <TouchableOpacity
            onPress={() => setShowTimePicker(true)}
            style={{
              padding: 10,
              backgroundColor: COLORS.secondary,
              borderRadius: 25,
              marginTop: 20,
            }}
          >
            <Text style={{ color: "#fff", textAlign: "center" }}>
              Select Time
            </Text>
          </TouchableOpacity>

          {showTimePicker && (
            <DateTimePicker
              value={selectedTime}
              mode="time"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              is24Hour={true}
              onChange={handleTimeSelection}
            />
          )}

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
          <TouchableOpacity
            onPress={() =>
              handleAddReminder({
                description: "Sample reminder",
              })
            }
            style={{
              padding: 10,
              backgroundColor: COLORS.primary,
              borderRadius: 25,
              marginTop: 20,
            }}
          >
            <Text style={{ color: "#fff", textAlign: "center" }}>
              Add Reminder
            </Text>
          </TouchableOpacity>

          {/* Reminder List */}
          <Text style={{ marginVertical: 10, fontSize: 18 }}>
            All Reminders:
          </Text>

          {reminders.length > 0 ? (
            reminders.map(renderReminderItem)
          ) : (
            <Text>No reminders added yet.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DailyReminders;
