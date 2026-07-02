import React from "react";
import {
  TextInput,
  StyleSheet,
  TextInputProps,
} from "react-native";

import { Colors } from "../../theme/colors";
import { Radius } from "../../theme/radius";

export default function AppInput(
  props: TextInputProps
) {
  return (
    <TextInput
      placeholderTextColor={Colors.textLight}
      style={styles.input}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: Colors.white,
    color: Colors.text,
  },
});