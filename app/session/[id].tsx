import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable } from "react-native";
import { router } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { getSession } from "@/features/session/api/api";
import { Colors } from "@/constants/Colors";

const STUDENT_ID = "stu_01";

export default function SessionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const loadSession = async () => {
      try {
        setLoading(true);

        const data = await getSession(STUDENT_ID, id);
        setSession(data);
      } catch (e) {
        console.error(e);
        setError("Failed to load session.");
      } finally {
        setLoading(false);
      }
    };

    loadSession();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color={Colors.primary}
        />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (!session) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Session not found.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top"]}
    >
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ChevronLeft
            size={24}
            color={Colors.text}
          />
        </Pressable>

        <Text style={styles.headerTitle}>Session Details</Text>

        <View style={styles.backButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heroCard}>
          <Text style={styles.sessionType}>
            {session.type.replaceAll("_", " ")}
          </Text>

          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              {session.status.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Duration</Text>
            <Text style={styles.statValue}>
              {(session.durationMs / 1000).toFixed(1)} sec
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Coins</Text>
            <Text style={[styles.statValue, { color: Colors.success }]}>
              +{session.coins}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Started</Text>
            <Text style={styles.smallValue}>
              {new Date(session.startedAt).toLocaleTimeString()}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Completed</Text>
            <Text style={styles.smallValue}>
              {session.completedAt
                ? new Date(session.completedAt).toLocaleTimeString()
                : "-"}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Timeline</Text>

        {session.timeline?.map((item: any, index: number) => (
          <View
            key={index}
            style={styles.timelineCard}
          >
            <View style={styles.timelineDot} />

            <View style={styles.timelineContent}>
              <Text style={styles.timelineType}>
                {item.type}
              </Text>

              <Text style={styles.timelineInfo}>
                {(item.durationMs / 1000).toFixed(1)} sec
              </Text>

              <Text style={styles.timelineDate}>
                {new Date(item.startedAt).toLocaleString()}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function Label({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.background,
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    color: Colors.text,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  heroCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    elevation: 2,
  },

  sessionType: {
    fontFamily: "Inter_700Bold",
    fontSize: 24,
    color: Colors.text,
    textTransform: "capitalize",
    marginBottom: 12,
  },

  statusBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  statusText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
    color: "#15803D",
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  statCard: {
    width: "48%",
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    elevation: 2,
  },

  statLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textSecondary,
  },

  statValue: {
    marginTop: 8,
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    color: Colors.text,
  },

  smallValue: {
    marginTop: 8,
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.text,
  },

  sectionTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
    color: Colors.text,
    marginBottom: 16,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
    marginTop: 5,
    marginRight: 14,
  },

  timelineContent: {
    flex: 1,
  },

  timelineType: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    color: Colors.text,
    textTransform: "capitalize",
  },

  timelineInfo: {
    marginTop: 4,
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textSecondary,
  },

  timelineDate: {
    marginTop: 2,
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textTertiary,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 20,
    textTransform: "capitalize",
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    gap: 16,
    marginBottom: 24,
  },
  timelineTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 12,
  },
  timelineCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  row: {
    gap: 4,
  },
  label: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
  },
  error: {
    color: "red",
    fontSize: 16,
  },
});