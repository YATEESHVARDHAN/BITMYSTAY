import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Colors } from "../../theme/colors";
import { Radius } from "../../theme/radius";
import { Shadows } from "../../theme/shadows";

const ROOM_TYPES = ["Single", "Double", "Suite"];

const AMENITIES = [
  "AC",
  "Pool",
  "Breakfast",
  "Spa",
  "Pet-friendly",
  "WiFi",
  "Bar",
  "Beach",
];

export default function SearchSection() {
  const [destination, setDestination] = useState("");
  const [room, setRoom] = useState<string | null>(null);
  const [amenities, setAmenities] = useState<string[]>([]);

  function toggleAmenity(name: string) {
    setAmenities((prev) =>
      prev.includes(name)
        ? prev.filter((a) => a !== name)
        : [...prev, name]
    );
  }

  return (
    <View style={styles.wrapper}>
      {/* Search Card */}

      <View style={styles.card}>

        <SearchField
          icon="search"
          label="Where"
          placeholder="City, region, or hotel"
          value={destination}
          onChangeText={setDestination}
        />

        <SearchField
          icon="calendar-outline"
          label="When"
          placeholder="Jul 12 - Jul 15"
        />

        <SearchField
          icon="people-outline"
          label="Guests"
          placeholder="2 Guests, 1 Room"
        />

        <Pressable style={styles.searchButton}>
          <Ionicons
            name="search"
            size={18}
            color="#fff"
          />

          <Text style={styles.searchText}>
            Search
          </Text>
        </Pressable>

      </View>

      {/* Room Types */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {ROOM_TYPES.map((item) => (
          <Chip
            key={item}
            title={item}
            active={room === item}
            onPress={() =>
              setRoom(room === item ? null : item)
            }
          />
        ))}
      </ScrollView>

      {/* Amenities */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {AMENITIES.map((item) => (
          <Chip
            key={item}
            title={item}
            active={amenities.includes(item)}
            onPress={() => toggleAmenity(item)}
          />
        ))}
      </ScrollView>

    </View>
  );
}

function SearchField({
  icon,
  label,
  placeholder,
  value,
  onChangeText,
}: any) {
  return (
    <View style={styles.field}>
      <Ionicons
        name={icon}
        size={18}
        color={Colors.primary}
      />

      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.label}>
          {label}
        </Text>

        <TextInput
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor="#9CA3AF"
          style={styles.input}
        />
      </View>
    </View>
  );
}

function Chip({
  title,
  active,
  onPress,
}: any) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        active && styles.activeChip,
      ]}
    >
      <Text
        style={[
          styles.chipText,
          active && {
            color: "#fff",
          },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({

  wrapper: {
    marginTop: -10,
    paddingHorizontal: 20,
  },

  card: {
    backgroundColor: "#FFFFFFEE",
    borderRadius: Radius.round,
    padding: 12,
    ...Shadows.card,
  },

  field: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },

  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#6B7280",
    textTransform: "uppercase",
  },

  input: {
    paddingTop: 4,
    fontSize: 16,
    color: Colors.text,
  },

  searchButton: {
    marginTop: 12,
    backgroundColor: Colors.primary,
    borderRadius: 999,
    paddingVertical: 15,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  searchText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "700",
  },

  chips: {
    paddingTop: 18,
    paddingBottom: 6,
  },

  chip: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    marginRight: 10,
  },

  activeChip: {
    backgroundColor: Colors.primary,
  },

  chipText: {
    fontWeight: "600",
    color: Colors.text,
  },

});