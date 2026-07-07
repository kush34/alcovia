import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Colors } from '@/constants/Colors';

import type { LucideIcon } from 'lucide-react-native';

interface StatsCardProps {
    icon: LucideIcon;

    value: string;
    label: string;

    background: string;
    iconColor: string;
}

export default function StatsCard({
  icon: Icon,
  value,
  label,
  background,
  iconColor,
}: StatsCardProps) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: background,
        },
      ]}
    >
      <Icon
        size={20}
        color={iconColor}
        strokeWidth={2}
      />

      <Text style={styles.value}>
        {value}
      </Text>

      <Text style={styles.label}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
  },

  value: {
    marginTop: 10,
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    color: Colors.text,
  },

  label: {
    marginTop: 4,
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
  },
});