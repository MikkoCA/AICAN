import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Redirect } from 'expo-router';

// Import screens with corrected paths
import DashboardScreen from '../../src/screens/DashboardScreen';
import WorkoutModeScreen from '../../src/screens/WorkoutModeScreen';
import PostWorkoutScreen from '../../src/screens/PostWorkoutScreen';
import MealTrackingScreen from '../../src/screens/MealTrackingScreen';
import ChatScreen from '../../src/screens/ChatScreen';
import AnalyticsScreen from '../../src/screens/AnalyticsScreen';

// Define the navigator type
export type AppStackParamList = {
  Dashboard: undefined;
  WorkoutMode: { workoutId: string };
  PostWorkout: { sessionId: string };
  MealTracking: undefined;
  Chat: undefined;
  Analytics: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      id={undefined}
      initialRouteName="Dashboard"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="WorkoutMode" component={WorkoutModeScreen} />
      <Stack.Screen name="PostWorkout" component={PostWorkoutScreen} />
      <Stack.Screen name="MealTracking" component={MealTrackingScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="Analytics" component={AnalyticsScreen} />
      {/* Add more screens as needed */}
    </Stack.Navigator>
  );
};

export default AppNavigator; 