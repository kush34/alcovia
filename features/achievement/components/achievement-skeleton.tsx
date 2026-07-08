import React from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";
import { SkeletonBlock as Skeleton } from "@/components/skeleton"; 

const ITEMS = Array.from({ length: 8 }, (_, i) => ({
  id: i.toString(),
}));

export default function AchievementSkeleton() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={ITEMS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            {/* Title */}
            <Skeleton
              width={170}
              height={34}
              borderRadius={8}
            />

            {/* Subtitle */}
            <Skeleton
              width={140}
              height={18}
              borderRadius={4}
              style={styles.subtitle}
            />

            {/* Hero Card */}
            <View style={styles.heroCard}>
              <Skeleton
                width={64}
                height={64}
                borderRadius={32}
              />

              <View style={styles.heroContent}>
                <Skeleton
                  width="70%"
                  height={20}
                  borderRadius={4}
                />

                <Skeleton
                  width="100%"
                  height={14}
                  borderRadius={4}
                  style={styles.spacing}
                />

                <Skeleton
                  width="80%"
                  height={14}
                  borderRadius={4}
                />

                <Skeleton
                  width="100%"
                  height={8}
                  borderRadius={4}
                  style={styles.progress}
                />

                <Skeleton
                  width={90}
                  height={14}
                  borderRadius={4}
                />
              </View>
            </View>

            {/* Stats */}
            <View style={styles.statsRow}>
              {Array.from({ length: 3 }).map((_, index) => (
                <View
                  key={index}
                  style={styles.statCard}
                >
                  <Skeleton
                    width={36}
                    height={28}
                    borderRadius={4}
                  />

                  <Skeleton
                    width={60}
                    height={14}
                    borderRadius={4}
                    style={styles.spacing}
                  />
                </View>
              ))}
            </View>
          </>
        }
        renderItem={() => (
          <View style={styles.card}>
            <Skeleton
              width={56}
              height={56}
              borderRadius={28}
            />

            <Skeleton
              width="85%"
              height={16}
              borderRadius={4}
              style={styles.cardSpacing}
            />

            <Skeleton
              width="65%"
              height={12}
              borderRadius={4}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },

  subtitle: {
    marginTop: 10,
    marginBottom: 24,
  },

  heroCard: {
    flexDirection: "row",
    padding: 20,
    borderRadius: 20,
    marginBottom: 24,
    alignItems: "flex-start",
    gap: 16,
  },

  heroContent: {
    flex: 1,
  },

  spacing: {
    marginTop: 10,
  },

  progress: {
    marginVertical: 16,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
    gap: 12,
  },

  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 18,
  },

  column: {
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    alignItems: "center",
    paddingVertical: 22,
    marginBottom: 16,
  },

  cardSpacing: {
    marginTop: 16,
    marginBottom: 10,
  },
});