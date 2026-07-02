import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Colors } from "../../theme/colors";
import { Spacing } from "../../theme/spacing";

const { width } = Dimensions.get("window");

export default function HeroSection() {
  return (
    <View style={styles.container}>
      {/* Background Glow */}
      <View style={styles.glow} />

      {/* Badge */}
      <View style={styles.badge}>
        <Ionicons
          name="sparkles"
          size={14}
          color={Colors.primary}
        />

        <Text style={styles.badgeText}>
          Booking, reimagined as a conversation
        </Text>
      </View>

      {/* Heading */}
      <Text style={styles.title}>
        Stop paying{"\n"}the listed rate.
      </Text>

      {/* Description */}
      <Text style={styles.description}>
        BidMyStay lets you privately offer your
        own price on boutique hotels worldwide.
        Hotels can accept, counter or decline.
        You only pay when both sides agree.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 70,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 30,
    backgroundColor: Colors.background,
    alignItems: "center",
    overflow: "hidden",
  },

  glow: {
    position: "absolute",
    width: width * 1.4,
    height: width * 1.4,
    borderRadius: width,
    backgroundColor: "#EEF2FF",
    top: -220,
    opacity: 0.8,
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFFCC",
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 28,
  },

  badgeText: {
    marginLeft: 8,
    color: "#4B5563",
    fontSize: 12,
    fontWeight: "600",
  },

  title: {
    textAlign: "center",
    fontSize: 42,
    fontWeight: "800",
    color: Colors.text,
    lineHeight: 50,
  },

  description: {
    textAlign: "center",
    marginTop: 22,
    color: Colors.textSecondary,
    fontSize: 16,
    lineHeight: 26,
    maxWidth: 520,
  },
});