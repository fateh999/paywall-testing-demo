import { Stack } from "expo-router";
import { Platform } from "react-native";
import Purchases from "react-native-purchases";

if (Platform.OS === "ios") {
  Purchases.configure({ apiKey: process.env.EXPO_PUBLIC_REVENUECAT_IOS_API_KEY as string });
} else {
  Purchases.configure({ apiKey: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY as string });
}

console.log(process.env.EXPO_PUBLIC_REVENUECAT_IOS_API_KEY);

export default function RootLayout() {
  return <Stack />;
}
