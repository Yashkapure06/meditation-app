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
import { COLORS, FONT, SIZES } from "../../constants";
import { Reminder } from "../../components";
// Import react-datepicker for web
import DatePicker from "react-datepicker";
import { useTheme } from "../../context/ThemeContext";

const DailyReminders = () => {
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  const [reminders, setReminders] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [userDetails, setUserDetails] = useState(null);

  // Setup notifications
  const setupNotifications = async () => {
    if (Platform.OS === "web") {
      // Web Notification API permissions
      if (Notification.permission !== "granted") {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
          alert("Please enable notifications for reminders.");
        }
      }
    } else {
      // Mobile notifications (expo-notifications)
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        alert("Please enable notifications.");
      }
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: false,
        }),
      });
    }
  };

  const loadUserDetails = async () => {
    const user = await AsyncStorage.getItem("userDetails");
    setUserDetails(JSON.parse(user));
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
      if (Platform.OS === "web") {
        // Web Notification API
        new Notification("Reminder", {
          body: reminder.description,
        });
        return reminder.id; // Return reminder ID for web (no real notification ID)
      } else {
        // Mobile Notifications (expo-notifications)
        const notificationId = await Notifications.scheduleNotificationAsync({
          content: {
            title: "Reminder",
            body: reminder.description,
          },
          trigger: { date: trigger },
        });
        return notificationId;
      }
    } catch (error) {
      console.error("Failed to schedule notification", error);
      return null;
    }
  };

  const handleAddReminder = async () => {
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
      description: `Hey ${userDetails?.userName}, it's time for your daily meditation!`,
      triggerDate: triggerDate.toISOString(),
    };

    // Schedule the notification
    const notificationId = await scheduleNotification(newReminder);

    if (notificationId) {
      newReminder.notificationId = notificationId;
      let storedReminders = await AsyncStorage.getItem("reminders");
      storedReminders = storedReminders ? JSON.parse(storedReminders) : [];
      storedReminders.push(newReminder);
      await AsyncStorage.setItem("reminders", JSON.stringify(storedReminders));

      loadAllReminders();
    }
  };

  const deleteReminder = async (id, notificationId) => {
    if (Platform.OS === "web") {
      console.log("Web does not need notification cancel.");
    } else {
      if (notificationId) {
        await Notifications.cancelScheduledNotificationAsync(notificationId);
      }
    }

    try {
      let storedReminders = await AsyncStorage.getItem("reminders");
      storedReminders = storedReminders ? JSON.parse(storedReminders) : [];
      const updatedReminders = storedReminders.filter(
        (reminder) => reminder.id !== id
      );
      await AsyncStorage.setItem("reminders", JSON.stringify(updatedReminders));
      loadAllReminders();
    } catch (error) {
      console.error("Failed to delete reminder", error);
    }
  };

  const renderReminderItem = (item) => (
    <Reminder item={item || null} deleteReminder={deleteReminder} />
  );

  const handleTimeSelection = (event, selected) => {
    if (Platform.OS === "web") {
      setSelectedTime(event);
    } else {
      if (event.type === "set" && selected) {
        const currentTime = selected;
        setSelectedTime(currentTime);
        setShowTimePicker(false);
      } else {
        setShowTimePicker(false);
      }
    }
  };

  const handleDateSelection = (day) => {
    setSelectedDate(day.dateString);
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: isDarkMode ? COLORS.darkBackground : COLORS.lightWhite,
      }}
    >
      <Stack.Screen
        options={{
          headerStyle: {
            backgroundColor: isDarkMode
              ? COLORS.darkBackground
              : COLORS.lightWhite,
          },
          headerTintColor: isDarkMode ? COLORS.darkText : COLORS.lightText,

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
            style={{
              borderColor: isDarkMode ? COLORS.darkText : COLORS.lightText,
              borderWidth: 0.2,
              borderRadius: SIZES.medium,
              backgroundColor: isDarkMode
                ? COLORS.darkBackground
                : COLORS.lightWhite,
              padding: SIZES.large,
            }}
            headerStyle={{
              color: isDarkMode ? COLORS.darkText : COLORS.lightText,
              backgroundColor: isDarkMode
                ? COLORS.darkBackground
                : COLORS.lightWhite,
            }}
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
            <Text
              style={{
                color: "#fff",
                textAlign: "center",
              }}
            >
              Select Time
            </Text>
          </TouchableOpacity>

          {showTimePicker &&
            (Platform.OS === "web" ? (
              <View
                style={{
                  marginTop: SIZES.large,
                  backgroundColor: "black",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: SIZES.medium,
                  width: "50%",
                  zIndex: 999,
                  position: "relative",
                }}
              >
                <DatePicker
                  selected={selectedTime}
                  onChange={(date) => handleTimeSelection(date)}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={1}
                  dateFormat="HH:mm"
                  customInput={
                    <View>
                      <Text style={{ color: "#fff", fontSize: 18 }}>
                        {selectedTime.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Text>
                    </View>
                  }
                />
              </View>
            ) : (
              <DateTimePicker
                value={selectedTime}
                mode="time"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                is24Hour={true}
                onChange={handleTimeSelection}
              />
            ))}

          <Text
            style={{
              marginVertical: 10,
              fontSize: 18,
              color: isDarkMode ? COLORS.darkText : COLORS.lightText,
            }}
          >
            Selected Date: {selectedDate || "None"}
          </Text>
          <Text
            style={{
              marginVertical: 10,
              fontSize: 18,
              color: isDarkMode ? COLORS.darkText : COLORS.lightText,
            }}
          >
            Selected Time:{" "}
            {selectedTime.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>

          <TouchableOpacity
            onPress={handleAddReminder}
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
