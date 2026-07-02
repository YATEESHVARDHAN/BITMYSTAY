import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  PressableProps,
} from "react-native";

import { Colors } from "../../theme/colors";
import { Radius } from "../../theme/radius";

interface Props extends PressableProps {
  title: string;
}

export default function AppButton({
  title,
  style,
  ...props
}: Props) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && { opacity: 0.85 },
        style,
      ]}
      {...props}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
  },

  text: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});