import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Colors } from '@/constants/Colors';

interface WeekActivity {
  day: string;
  sessions: number;
  today: boolean;
}

interface WeeklyChartProps {
  data: WeekActivity[];
}

export default function WeeklyChart({
  data,
}: WeeklyChartProps) {
  const maxSessions = useMemo(() => {
    return Math.max(...data.map((d) => d.sessions), 1);
  }, [data]);

  return (
    <>
      <Text style={styles.sectionTitle}>
        This Week
      </Text>

      <View style={styles.chart}>
        {data.map((item,index) => {
          const height =
            (item.sessions / maxSessions) * 100;

          return (
            <View
              key={index}
              style={styles.chartColumn}
            >
              <View
                style={[
                  styles.bar,
                  {
                    height: `${Math.max(height, 6)}%`,
                    backgroundColor: item.today
                      ? Colors.primary
                      : Colors.primaryLight,
                  },
                ]}
              />

              <Text
                style={[
                  styles.dayLabel,
                  item.today &&
                    styles.activeDay,
                ]}
              >
                {item.day}
              </Text>
            </View>
          );
        })}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    marginBottom: 42,
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
  },

  chart: {
    height: 140,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',

    paddingBottom: 24,
    marginBottom: 24,

    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  chartColumn: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    height: '100%',
  },

  bar: {
    width: '70%',
    maxWidth: 34,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    minHeight: 6,
  },

  dayLabel: {
    marginTop: 8,
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.textTertiary,
  },

  activeDay: {
    color: Colors.primary,
  },
});