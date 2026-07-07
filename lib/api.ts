import axios from 'axios';
import { Platform } from 'react-native';

const getBaseURL = () => {
  if (__DEV__) {
    if (Platform.OS === 'android') {
      // Android Emulator
      return 'http://10.0.2.2:3000/api';
    }

    if (Platform.OS === 'ios') {
      // iOS Simulator
      return 'http://172.20.10.5:3000/api';
    }

    // Expo Web
    return 'http://localhost:3000/api';
  }

  // Replace with your production API URL
  return 'https://your-api-domain.com/api';
};

export const api = axios.create({
  baseURL: getBaseURL(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});