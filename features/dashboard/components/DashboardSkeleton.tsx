import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import type { DimensionValue } from "react-native";

type SkeletonBlockProps = {
  width: DimensionValue;
  height: number;
  borderRadius?: number;
  style?: ViewStyle;
};
const SkeletonBlock = ({
  width,
  height,
  borderRadius = 12,
  style,
}: SkeletonBlockProps) => {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: "#E5E7EB",
          opacity,
        },
        style,
      ]}
    />
  );
};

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