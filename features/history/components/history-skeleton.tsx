import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";
import { SkeletonBlock as Skeleton } from "@/components/skeleton"; 

const FILTER_COUNT = 4;
const CARD_COUNT = 6;

export default function HistorySkeleton() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Title */}
        <Skeleton
          width={110}
          height={34}
          borderRadius={8}
        />

        {/* Filters */}
        <View style={styles.filterRow}>
          {Array.from({ length: FILTER_COUNT }).map(
            (_, index) => (
              <Skeleton
                key={index}
                width={70}
                height={36}
                borderRadius={18}
              />
            )
          )}
        </View>

        {/* Cards */}
        {Array.from({ length: CARD_COUNT }).map(
          (_, index) => (
            <View
              key={index}
              style={styles.card}
            >
              <View style={styles.row}>
                <Skeleton
                  width={140}
                  height={18}
                  borderRadius={4}
                />

                <Skeleton
                  width={55}
                  height={24}
                  borderRadius={12}
                />
              </View>

              <Skeleton
                width="65%"
                height={14}
                borderRadius={4}
                style={styles.spacing}
              />

              <View style={styles.row}>
                <Skeleton
                  width={90}
                  height={14}
                  borderRadius={4}
                />

                <Skeleton
                  width={70}
                  height={14}
                  borderRadius={4}
                />
              </View>
            </View>
          )
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  filterRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
    marginBottom: 24,
  },
  card: {
    paddingVertical: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E7EB",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  spacing: {
    marginVertical: 12,
  },
});