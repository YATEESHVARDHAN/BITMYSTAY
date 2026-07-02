import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../theme/colors";

export default function Logo() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="bed"
        size={26}
        color={Colors.primary}
      />

      <Text style={styles.title}>
        BidMyStay
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },

  title: {
    marginLeft: 8,
    fontSize: 22,
    fontWeight: "700",
    color: Colors.primary,
  },
});