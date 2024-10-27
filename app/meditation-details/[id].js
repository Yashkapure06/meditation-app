import { Stack, useGlobalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Share,
  Alert,
} from "react-native";

import {
  Company,
  About,
  Footer,
  Tabs,
  ScreenHeaderBtn,
  Specifics,
} from "../../components";
import { COLORS, icons, SIZES } from "../../constants";
import useFetch from "../../hook/useFetch";
import { useTheme } from "../../context/ThemeContext";

const tabs = ["About", "Instructions"];

const MeditationDetails = () => {
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  const router = useRouter();
  const params = useGlobalSearchParams();
  const id = params.id;
  const { data, isLoading, error, refetch } = useFetch("search", {
    query: id,
  });
  const meditationItem = useFetch().getItemById(parseInt(id, 10));

  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    refetch();
    setRefreshing(false);
  }, []);

  const displayTabContent = () => {
    switch (activeTab) {
      // case "Qualifications":
      //   return (
      //     <Specifics
      //       title="Qualifications"
      //       points={meditationItem.job_highlights?.Qualifications ?? ["N/A"]}
      //     />
      //   );

      case "About":
        return (
          <About
            title={meditationItem.title}
            info={meditationItem.description ?? "No data provided"}
          />
        );

      case "Instructions":
        return (
          <Specifics
            title="Instructions"
            points={meditationItem.instructions ?? ["N/A"]}
          />
        );

      default:
        return null;
    }
  };
  const onShare = async () => {
    try {
      const result = await Share.share({
        message: `Check out this meditation: ${meditationItem.title} (${meditationItem.duration})`,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // do something
          const activityType = result.activityType;
          return activityType;
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      Alert.alert(error.message);
    }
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

          headerRight: () => (
            <ScreenHeaderBtn
              iconUrl={icons.share}
              dimension="60%"
              handlePress={() => onShare()}
            />
          ),
          headerTitle: "",
        }}
      />

      <>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {isLoading ? (
            <ActivityIndicator size="large" color={COLORS.primary} />
          ) : error ? (
            <Text>Something went wrong</Text>
          ) : meditationItem.length === 0 ? (
            <Text>No data available</Text>
          ) : (
            <View style={{ padding: SIZES.medium, paddingBottom: 100 }}>
              <Company
                isDarkMode={isDarkMode}
                companyLogo={meditationItem.image}
                meditationTitle={meditationItem.title}
                duration={meditationItem.duration}
                target={meditationItem.target}
              />

              <Tabs
                tabs={tabs}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />

              {displayTabContent()}
            </View>
          )}
        </ScrollView>

        <Footer isDarkMode={isDarkMode} data={meditationItem} />
      </>
    </SafeAreaView>
  );
};

export default MeditationDetails;
