import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SkeletonBlock as Skeleton } from "@/components/skeleton";

export default function SessionDetailsSkeleton() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Skeleton
          width={40}
          height={40}
          borderRadius={20}
        />

        <Skeleton
          width={150}
          height={24}
          borderRadius={6}
        />

        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Hero Card */}
        <View style={styles.heroCard}>
          <Skeleton
            width={170}
            height={28}
            borderRadius={6}
          />

          <Skeleton
            width={90}
            height={32}
            borderRadius={16}
            style={{ marginTop: 16 }}
          />
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {Array.from({ length: 4 }).map((_, index) => (
            <View
              key={index}
              style={styles.statCard}
            >
              <Skeleton
                width={70}
                height={14}
                borderRadius={4}
              />

              <Skeleton
                width={80}
                height={22}
                borderRadius={4}
                style={{ marginTop: 12 }}
              />
            </View>
          ))}
        </View>

        {/* Timeline title */}
        <Skeleton
          width={90}
          height={24}
          borderRadius={6}
          style={styles.sectionTitle}
        />

        {/* Timeline Items */}
        {Array.from({ length: 5 }).map((_, index) => (
          <View
            key={index}
            style={styles.timelineCard}
          >
            <Skeleton
              width={12}
              height={12}
              borderRadius={6}
              style={{ marginTop: 6 }}
            />

            <View style={styles.timelineContent}>
              <Skeleton
                width={120}
                height={18}
                borderRadius={4}
              />

              <Skeleton
                width={80}
                height={14}
                borderRadius={4}
                style={{ marginTop: 8 }}
              />

              <Skeleton
                width={170}
                height={14}
                borderRadius={4}
                style={{ marginTop: 8 }}
              />
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },

  content: {
    padding: 24,
    paddingBottom: 32,
  },

  heroCard: {
    padding: 24,
    borderRadius: 20,
    marginBottom: 24,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 32,
  },

  statCard: {
    width: "48%",
    padding: 18,
    marginBottom: 16,
    borderRadius: 16,
  },

  sectionTitle: {
    marginBottom: 20,
  },

  timelineCard: {
    flexDirection: "row",
    marginBottom: 24,
    alignItems: "flex-start",
  },

  timelineContent: {
    flex: 1,
    marginLeft: 16,
  },
});