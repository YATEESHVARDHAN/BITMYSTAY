import React from "react";
import { Text } from "react-native";
import { Colors } from "../../theme/colors";

interface Props {
  amount: number;
}

export default function PriceTag({
  amount,
}: Props) {
  return (
    <Text
      style={{
        color: Colors.primary,
        fontWeight: "700",
        fontSize: 18,
      }}
    >
      ₹{amount}/night
    </Text>
  );
}