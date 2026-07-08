import React, { useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Coins, Flame, Target } from 'lucide-react-native';

import ProgressRing from './ProgressRing';
import WeeklyChart from './WeeklyChart';
import StatsCard from './StatsCard';
import { Colors } from '@/constants/Colors';
import type { DashboardData } from '../types/types';
import { useRouter } from 'expo-router';

interface DashboardContentProps {
  data: DashboardData;
  onStartSession: () => void;
}

export default function DashboardContent({
  data,
  onStartSession,
}: DashboardContentProps) {
  const stats = useMemo(
    () => [
      {
        icon: Target,
        value: data.totalSessions.toString(),
        label: 'SESSIONS',
        background: Colors.primaryLight,
        iconColor: Colors.primary,
      },
      {
        icon: Coins,
        value: data.coins.toString(),
        label: 'COINS',
        background: Colors.successLight,
        iconColor: Colors.success,
      },
      {
        icon: Flame,
        value: data.currentStreak.toString(),
        label: 'DAY STREAK',
        background: Colors.amberLight,
        iconColor: Colors.amber,
      },
    ],
    [data]
  );
  const router = useRouter();
  const progress =
    data.dailyGoal === 0
      ? 0
      : data.completedToday / data.dailyGoal;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.greetingRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {data.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </Text>
          </View>

          <View>
            <Text style={styles.greetingTitle}>
              Hey, {data.name}
            </Text>

            <Text style={styles.greetingSubtitle}>
              Let's crush this week
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          {stats.map((item) => (
            <StatsCard
              key={item.label}
              {...item}
            />
          ))}
        </View>

        <Text style={styles.sectionTitle}>
          This Week
        </Text>

        <WeeklyChart data={data.weekActivity} />

        <Text style={styles.sectionTitle}>
          Today's Progress
        </Text>

        <View style={styles.progressCard}>
          <ProgressRing dailyGoal={data.dailyGoal} completedToday={data.completedToday} />

          <View style={styles.progressText}>
            <Text style={styles.progressHeading}>
              Almost there!
            </Text>

            <Text style={styles.progressDescription}>
              {Math.max(
                data.dailyGoal - data.completedToday,
                0
              )}{' '}
              more session
              {data.dailyGoal - data.completedToday === 1
                ? ''
                : 's'}{' '}
              to reach today's goal.
            </Text>
          </View>
        </View>Chart

        <TouchableOpacity
          style={styles.startButton}
          onPress={onStartSession}
          activeOpacity={0.9}
        >
            <Text>Start Session</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  avatarText: {
    color: Colors.primary,
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
  },

  greetingTitle: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
  },

  greetingSubtitle: {
    marginTop: 2,
    color: Colors.textSecondary,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },

  sectionTitle: {
    marginBottom: 14,
    fontSize: 16,
    color: Colors.text,
    fontFamily: 'Inter_700Bold',
  },

  progressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },

  progressText: {
    flex: 1,
    marginLeft: 18,
  },

  progressHeading: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.text,
  },

  progressDescription: {
    marginTop: 4,
    fontFamily: 'Inter_400Regular',
    color: Colors.textSecondary,
    lineHeight: 20,
  },

  startButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 16,
  },

  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
  },
});