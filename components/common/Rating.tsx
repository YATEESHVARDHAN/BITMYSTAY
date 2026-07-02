import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../theme/colors";

interface Props {
  rating: number;
}

export default function Rating({ rating }: Props) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="star"
        size={15}
        color={Colors.star}
      />

      <Text style={styles.text}>
        {rating.toFixed(1)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },

  text: {
    marginLeft: 4,
    fontWeight: "600",
  },
});