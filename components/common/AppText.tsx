import React from "react";
import { Text, TextProps } from "react-native";
import { Colors } from "../../theme/colors";

interface Props extends TextProps {}

export default function AppText({
  style,
  children,
  ...props
}: Props) {
  return (
    <Text
      style={[
        {
          color: Colors.text,
          fontSize: 16,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}