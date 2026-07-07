import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Coins,
  Target,
  Zap,
  Timer,
} from 'lucide-react-native';

import { Colors } from '@/constants/Colors';

const FILTERS = [
  'Today',
  'This Week',
  'This Month',
  'All',
];

const sessions = [
  {
    id: '1',
    type: 'Deep Focus',
    duration: '25 min',
    date: 'Today, 2:30 PM',
    coins: 50,
    color: Colors.primaryLight,
    iconColor: Colors.primary,
    Icon: Target,
  },
  {
    id: '2',
    type: 'Quick Sprint',
    duration: '15 min',
    date: 'Today, 11:00 AM',
    coins: 30,
    color: Colors.successLight,
    iconColor: Colors.success,
    Icon: Zap,
  },
  {
    id: '3',
    type: 'Deep Focus',
    duration: '25 min',
    date: 'Yesterday, 4:15 PM',
    coins: 50,
    color: Colors.primaryLight,
    iconColor: Colors.primary,
    Icon: Target,
  },
  {
    id: '4',
    type: 'Pomodoro',
    duration: '25 min',
    date: 'Yesterday, 10:30 AM',
    coins: 50,
    color: Colors.amberLight,
    iconColor: Colors.amber,
    Icon: Timer,
  },
  {
    id: '5',
    type: 'Quick Sprint',
    duration: '15 min',
    date: 'Thu, 6:00 PM',
    coins: 30,
    color: Colors.successLight,
    iconColor: Colors.success,
    Icon: Zap,
  },
];

function SessionCard({ item }: any) {
  const Icon = item.Icon;

  return (
    <Pressable style={styles.card}>
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: item.color,
          },
        ]}
      >
        <Icon
          size={20}
          color={item.iconColor}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.sessionTitle}>
          {item.type}
        </Text>

        <Text style={styles.sessionMeta}>
          {item.duration} • {item.date}
        </Text>
      </View>

      <View style={styles.coinContainer}>
        <Coins
          size={16}
          color={Colors.success}
        />

        <Text style={styles.coinText}>
          +{item.coins}
        </Text>
      </View>
    </Pressable>
  );
}

export default function HistoryScreen() {
  const [selected, setSelected] =
    useState('This Week');

  const filtered = useMemo(() => {
    return sessions;
  }, [selected]);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <Text style={styles.title}>
              History
            </Text>

            <View style={styles.filterRow}>
              {FILTERS.map((filter) => (
                <Pressable
                  key={filter}
                  onPress={() =>
                    setSelected(filter)
                  }
                  style={[
                    styles.filter,
                    selected === filter &&
                      styles.activeFilter,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      selected === filter &&
                        styles.activeFilterText,
                    ]}
                  >
                    {filter}
                  </Text>
                </Pressable>
              ))}
            </View>
          </>
        }
        renderItem={({ item }) => (
          <SessionCard item={item} />
        )}
        ListFooterComponent={
          <Text style={styles.footer}>
            Scroll for more
          </Text>
        }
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
    marginBottom: 16,
  },

  filterRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  filter: {
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
  },

  activeFilter: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  filterText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.textSecondary,
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,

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
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  info: {
    flex: 1,
  },

  sessionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: Colors.text,
    marginBottom: 2,
  },

  sessionMeta: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textTertiary,
  },

  coinContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  coinText: {
    marginLeft: 4,
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    color: Colors.success,
  },

  footer: {
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 10,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textTertiary,
  },

  // Optional states (recommended since the spec leaves these to you)

  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },

  emptyTitle: {
    marginTop: 16,
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    color: Colors.text,
  },

  emptySubtitle: {
    marginTop: 8,
    textAlign: 'center',
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
  },

  retryButton: {
    marginTop: 24,
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },

  retryText: {
    color: '#fff',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },

  skeletonCard: {
    height: 72,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    marginBottom: 10,
  },
});