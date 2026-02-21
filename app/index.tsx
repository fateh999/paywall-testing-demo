import usePaywall from "@/src/hooks/use-paywall";
import { Stack } from "expo-router";
import React from "react";
import { ActivityIndicator, Alert, View } from "react-native";
import RevenueCatUI from "react-native-purchases-ui";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PaywallScreen() {
  const insets = useSafeAreaInsets();
  const { offering } = usePaywall(undefined);

  const onPurchaseCompleted = () => {
    Alert.alert("Purchase completed");
  };

  if (!offering) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <View style={{ flex: 1, paddingTop: insets.top }}>
        <RevenueCatUI.Paywall
          options={{ offering }}
          onPurchaseCompleted={onPurchaseCompleted}
          onRestoreCompleted={onPurchaseCompleted}
        />
      </View>
    </>
  );
}
