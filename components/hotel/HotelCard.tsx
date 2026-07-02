import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Colors } from "../../theme/colors";
import { Radius } from "../../theme/radius";
import { Shadows } from "../../theme/shadows";

export interface HotelCardData {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  city: string;
  country: string;
  base_price: number;
  rating: number | null;
  review_count: number | null;
  cover_image: string | null;
  amenities: string[] | null;
  hotel_type: string | null;
}

interface Props {
  hotel: HotelCardData;
}

export default function HotelCard({
  hotel,
}: Props) {
  return (
    <Pressable
      onPress={() =>
        router.push(`/hotel/${hotel.slug}`)
      }
      style={({ pressed }) => [
        styles.card,
        pressed && {
          transform: [{ scale: 0.98 }],
        },
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri:
              hotel.cover_image ||
              "https://placehold.co/600x400",
          }}
          style={styles.image}
        />

        {!!hotel.hotel_type && (
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>
              {hotel.hotel_type}
            </Text>
          </View>
        )}

        <View style={styles.bidBadge}>
          <Text style={styles.bidText}>
            Bid From ₹
            {Math.round(
              hotel.base_price * 0.6
            )}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.row}>
          <Text
            numberOfLines={1}
            style={styles.title}
          >
            {hotel.name}
          </Text>

          <View style={styles.rating}>
            <Ionicons
              name="star"
              size={14}
              color="#FBBF24"
            />

            <Text style={styles.ratingText}>
              {(hotel.rating ?? 0).toFixed(1)}
            </Text>
          </View>
        </View>

        {!!hotel.tagline && (
          <Text
            numberOfLines={1}
            style={styles.tagline}
          >
            {hotel.tagline}
          </Text>
        )}

        <View style={styles.location}>
          <Ionicons
            name="location-outline"
            size={14}
            color="#6B7280"
          />

          <Text style={styles.locationText}>
            {hotel.city}, {hotel.country}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.oldPrice}>
            ₹{hotel.base_price}
          </Text>

          <Text style={styles.footerText}>
            listed/night
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xxl,
    overflow: "hidden",
    marginBottom: 20,
    ...Shadows.card,
  },

  imageContainer: {
    position: "relative",
  },

  image: {
    width: "100%",
    height: 220,
  },

  typeBadge: {
    position: "absolute",
    top: 16,
    left: 16,
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  bidBadge: {
    position: "absolute",
    right: 16,
    top: 16,
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  bidText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },

  typeText: {
    fontWeight: "600",
    color: Colors.text,
    fontSize: 12,
  },

  content: {
    padding: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    flex: 1,
    fontWeight: "700",
    fontSize: 18,
    color: Colors.text,
    marginRight: 8,
  },

  rating: {
    flexDirection: "row",
    alignItems: "center",
  },

  ratingText: {
    marginLeft: 4,
    fontWeight: "600",
  },

  tagline: {
    marginTop: 8,
    color: Colors.textSecondary,
  },

  location: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  locationText: {
    marginLeft: 4,
    color: Colors.textSecondary,
    fontSize: 13,
  },

  footer: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  oldPrice: {
    textDecorationLine: "line-through",
    color: Colors.textSecondary,
  },

  footerText: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
});