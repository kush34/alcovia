import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Award,
  Lock,
  Trophy,
  Flame,
  Coins,
  Star,
} from 'lucide-react-native';

import { Colors } from '@/constants/Colors';

const achievements = [
  {
    id: '1',
    title: 'First Steps',
    icon: Award,
    unlocked: true,
    progress: 100,
    subtitle: 'Completed',
    color: Colors.primary,
    background: Colors.primaryLight,
  },
  {
    id: '2',
    title: 'Week Warrior',
    icon: Flame,
    unlocked: true,
    progress: 100,
    subtitle: 'Completed',
    color: Colors.amber,
    background: Colors.amberLight,
  },
  {
    id: '3',
    title: 'Coin Starter',
    icon: Coins,
    unlocked: true,
    progress: 100,
    subtitle: 'Completed',
    color: Colors.success,
    background: Colors.successLight,
  },
  {
    id: '4',
    title: 'Focus Master',
    icon: Star,
    unlocked: true,
    progress: 100,
    subtitle: 'Completed',
    color: Colors.primary,
    background: Colors.primaryLight,
  },
  {
    id: '5',
    title: 'Early Bird',
    icon: Trophy,
    unlocked: true,
    progress: 100,
    subtitle: 'Completed',
    color: Colors.amber,
    background: Colors.amberLight,
  },
  {
    id: '6',
    title: 'Streak Legend',
    icon: Lock,
    unlocked: false,
    progress: 17,
    subtitle: '5 / 30 Days',
    color: Colors.textTertiary,
    background: Colors.surface,
  },
  {
    id: '7',
    title: 'Coin Collector',
    icon: Lock,
    unlocked: false,
    progress: 34,
    subtitle: '340 / 1000',
    color: Colors.textTertiary,
    background: Colors.surface,
  },
  {
    id: '8',
    title: 'Marathon',
    icon: Lock,
    unlocked: false,
    progress: 48,
    subtitle: '24 / 50',
    color: Colors.textTertiary,
    background: Colors.surface,
  },
];

function AchievementCard({ item }: any) {
  const Icon = item.icon;

  return (
    <Pressable style={styles.card}>
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: item.background,
          },
        ]}
      >
        <Icon
          size={22}
          color={item.color}
        />
      </View>

      <Text style={styles.cardTitle}>
        {item.title}
      </Text>

      <Text style={styles.cardSubtitle}>
        {item.subtitle}
      </Text>

      {!item.unlocked && (
        <>
          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${item.progress}%`,
                },
              ]}
            />
          </View>

          <Text style={styles.progressText}>
            {item.progress}%
          </Text>
        </>
      )}
    </Pressable>
  );
}

export default function AchievementScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={achievements}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <Text style={styles.title}>
              Achievements
            </Text>

            <Text style={styles.subtitle}>
              5 of 12 unlocked
            </Text>

            {/* Hero Card */}

            <View style={styles.heroCard}>
              <View style={styles.heroIcon}>
                <Trophy
                  color={Colors.primary}
                  size={28}
                />
              </View>

              <View style={styles.heroContent}>
                <Text style={styles.heroTitle}>
                  Achievement Hunter
                </Text>

                <Text style={styles.heroDescription}>
                  Keep going! Only 7 achievements left.
                </Text>

                <View style={styles.heroProgress}>
                  <View
                    style={[
                      styles.heroProgressFill,
                      {
                        width: '42%',
                      },
                    ]}
                  />
                </View>

                <Text style={styles.heroPercent}>
                  42% Complete
                </Text>
              </View>
            </View>

            {/* Stats */}

            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>5</Text>
                <Text style={styles.statLabel}>
                  Unlocked
                </Text>
              </View>

              <View style={styles.statCard}>
                <Text style={styles.statNumber}>12</Text>
                <Text style={styles.statLabel}>
                  Best Streak
                </Text>
              </View>

              <View style={styles.statCard}>
                <Text style={styles.statNumber}>340</Text>
                <Text style={styles.statLabel}>
                  Coins
                </Text>
              </View>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <AchievementCard item={item} />
        )}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 30,
  },

  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    color: Colors.text,
  },

  subtitle: {
    marginTop: 4,
    marginBottom: 20,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
  },

  heroCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },

    elevation: 2,
  },

  heroIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  heroContent: {
    flex: 1,
  },

  heroTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.text,
  },

  heroDescription: {
    marginTop: 4,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 20,
  },

  heroProgress: {
    marginTop: 14,
    height: 8,
    borderRadius: 8,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },

  heroProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 8,
  },

  heroPercent: {
    marginTop: 8,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: Colors.primary,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 10,
  },

  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingVertical: 18,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },

    elevation: 2,
  },

  statNumber: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    color: Colors.text,
  },

  statLabel: {
    marginTop: 6,
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  column: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  card: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },

    elevation: 2,
  },

  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  cardTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: Colors.text,
  },

  cardSubtitle: {
    marginTop: 4,
    marginBottom: 12,
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
  },

  progressBackground: {
    height: 6,
    borderRadius: 6,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 6,
  },

  progressText: {
    marginTop: 6,
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'right',
  },

  // Optional detail card if you decide to add selection later

  detailCard: {
    marginTop: 20,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },

    elevation: 2,
  },

  detailTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    color: Colors.text,
  },

  detailDescription: {
    marginTop: 8,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
  },

  detailProgress: {
    marginTop: 18,
    height: 8,
    borderRadius: 8,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },

  detailProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 8,
  },

  detailProgressText: {
    marginTop: 8,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.primary,
    textAlign: 'right',
  },
});