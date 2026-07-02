import React from "react";
import {
  View,
 Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";

import Logo from "../common/Logo";
import { Colors } from "../../theme/colors";
import { supabase } from "../../lib/supabase";

export default function SiteHeader() {
  const { data: session } = useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const { data } = await supabase.auth.getSession();
      return data.session;
    },
  });

  return (
    <BlurView intensity={80} style={styles.container}>
      <Logo />

      <View style={styles.right}>
        {session ? (
          <PrimaryButton
            title="Open App"
            onPress={() => router.push("/(tabs)/home")}
          />
        ) : (
          <>
            <TextButton
              title="Sign In"
              onPress={() => router.push("/(auth)/login")}
            />

            <PrimaryButton
              title="Get Started"
              onPress={() => router.push("/(auth)/signup")}
            />
          </>
        )}

        <Pressable style={styles.menu}>
          <Ionicons
            name="menu"
            size={24}
            color={Colors.text}
          />
        </Pressable>
      </View>
    </BlurView>
  );
}

function PrimaryButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={styles.primary}
      onPress={onPress}
    >
      <Text style={styles.primaryText}>
        {title}
      </Text>
    </Pressable>
  );
}

function TextButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress}>
      <Text style={styles.textButton}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 72,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#ECECEC",
  },

  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  menu: {
    marginLeft: 4,
  },

  primary: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
  },

  primaryText: {
    color: "#fff",
    fontWeight: "700",
  },

  textButton: {
    color: Colors.text,
    fontWeight: "600",
  },
});