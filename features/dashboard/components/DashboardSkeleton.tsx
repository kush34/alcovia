import React from "react";
import {
  StyleSheet,
  View,
} from "react-native";
import { SkeletonBlock } from "@/components/skeleton";

const DashboardSkeleton = () => {
  return (
    <View style={styles.container}>
      {/* Greeting */}
      <SkeletonBlock width={120} height={32} borderRadius={8} />

      {/* Stats Cards */}
      <View style={styles.cards}>
        {[1, 2, 3].map((item) => (
          <SkeletonBlock
            key={item}
            width={110}
            height={120}
            borderRadius={16}
          />
        ))}
      </View>

      {/* Chart */}
      <SkeletonBlock
        width="100%"
        height={360}
        borderRadius={20}
        style={{ marginTop: 30 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop:40,
    padding: 20,
  },
  cards: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
});

export default DashboardSkeleton;