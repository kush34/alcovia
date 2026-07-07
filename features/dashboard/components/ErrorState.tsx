import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';
import { CircleAlert } from 'lucide-react-native';

import { Colors } from '@/constants/Colors';

interface ErrorStateProps {
  onRetry: () => void;
  title?: string;
  message?: string;
}

export default function ErrorState({
  onRetry,
  title = "Couldn't load dashboard",
  message = 'Please check your internet connection and try again.',
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <CircleAlert
        size={56}
        color={Colors.error}
      />

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>

      <Pressable
        style={styles.button}
        onPress={onRetry}
      >
        <Text style={styles.buttonText}>
          Retry
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    backgroundColor: Colors.background,
  },

  title: {
    marginTop: 20,
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: Colors.text,
    textAlign: 'center',
  },

  message: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    color: Colors.textSecondary,
    fontFamily: 'Inter_400Regular',
  },

  button: {
    marginTop: 24,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },

  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
  },
});