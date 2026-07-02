import React from "react";
import {
  View,
  StyleSheet,
  ViewProps,
} from "react-native";

import { Colors } from "../../theme/colors";
import { Radius } from "../../theme/radius";
import { Shadows } from "../../theme/shadows";

export default function AppCard({
  style,
  children,
  ...props
}: ViewProps) {
  return (
    <View
      style={[
        styles.card,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.xl,
    padding: 16,
    ...Shadows.card,
  },
});