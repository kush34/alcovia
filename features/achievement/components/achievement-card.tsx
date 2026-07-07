
import { Achievement } from "@/types/api";
import type { LucideIcon } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "@/constants/Colors"
type AchievementCardData = Achievement & {
    unlocked: boolean;
    Icon: LucideIcon;
    color: string;
    background: string;
};

type AchievementCardProps = {
    item: AchievementCardData;
};

export default function AchievementCard({
    item,
}: AchievementCardProps) {
    const Icon = item.Icon;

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
                {item.name}
            </Text>

            <Text style={styles.cardSubtitle}>
                {item.description}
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
                        {item.current} / {item.target}
                    </Text>
                </>
            )}
        </Pressable>
    );
}

// achievement-card.tsx

const styles = StyleSheet.create({
    card: {
        width: '48%',
        backgroundColor: Colors.surface,
        borderRadius: 16,
        padding: 16,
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
    },

    progressText: {
        marginTop: 6,
        textAlign: 'right',
        fontFamily: 'Inter_500Medium',
        fontSize: 11,
        color: Colors.textSecondary,
    },
});