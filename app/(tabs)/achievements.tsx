import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Trophy,
} from 'lucide-react-native';
import AchievementCard from '@/features/achievement/components/achievement-card';
import { Colors } from '@/constants/Colors';
import { useAchievement } from '@/features/achievement/hooks/useAchievement';
import AchievementSkeleton from '@/features/achievement/components/achievement-skeleton';

export default function AchievementScreen() {
  const {
    data,
    loading,
    error,
    refetch,
  } = useAchievement();

  const completion =
    data?.stats.total
      ? Math.round(
          (data.stats.unlocked / data.stats.total) * 100
        )
      : 0;

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <AchievementSkeleton/>
      </SafeAreaView>
    );
  }

  if (error || !data) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text>Failed to load achievements.</Text>

        <Pressable
          style={styles.retryButton}
          onPress={refetch}
        >
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data.achievements}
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
              {data.stats.unlocked} of {data.stats.total} unlocked
            </Text>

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
                  Keep going! Only{" "}
                  {Math.max(
                    data.stats.total - data.stats.unlocked,
                    0
                  )}{" "}
                  achievements left.
                </Text>

                <View style={styles.heroProgress}>
                  <View
                    style={[
                      styles.heroProgressFill,
                      {
                        width: `${completion}%`,
                      },
                    ]}
                  />
                </View>

                <Text style={styles.heroPercent}>
                  {completion}% Complete
                </Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>
                  {data.stats.unlocked}
                </Text>

                <Text style={styles.statLabel}>
                  Unlocked
                </Text>
              </View>

              <View style={styles.statCard}>
                <Text style={styles.statNumber}>
                  {data.stats.streak}
                </Text>

                <Text style={styles.statLabel}>
                  Best Streak
                </Text>
              </View>

              <View style={styles.statCard}>
                <Text style={styles.statNumber}>
                  {data.stats.coins}
                </Text>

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
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  retryButton: {
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: Colors.primary,
  },

  retryText: {
    color: "#fff",
    fontFamily: "Inter_600SemiBold",
  },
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