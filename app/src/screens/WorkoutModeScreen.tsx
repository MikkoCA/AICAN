import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, IconButton } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router';
import globalStyles from '../styles/globalStyles';
import theme from '../styles/theme';
import Button from '../_components/Button';

const WorkoutModeScreen = () => {
  const router = useRouter();
  const { workoutId } = useLocalSearchParams<{ workoutId: string }>();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => router.back()}
        />
        <Text style={styles.title}>Workout Mode</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.subtitle}>Workout ID: {workoutId}</Text>
        <Text style={styles.paragraph}>
          This is a placeholder for the workout mode screen. Here, users will be able to:
        </Text>
        <View style={styles.featureList}>
          <Text style={styles.featureItem}>• Track their current workout session</Text>
          <Text style={styles.featureItem}>• View exercise details and instructions</Text>
          <Text style={styles.featureItem}>• Log sets, reps, and weights</Text>
          <Text style={styles.featureItem}>• Use the built-in timer for rest periods</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button 
          onPress={() => router.replace({
            pathname: '/post-workout',
            params: { sessionId: 'sample-session-id' }
          })}
          style={styles.button}
        >
          Complete Workout
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: theme.colors.surface,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 16,
    color: theme.colors.text,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.text,
    marginBottom: 16,
  },
  featureList: {
    marginBottom: 24,
  },
  featureItem: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
    color: theme.colors.text,
  },
  footer: {
    padding: 16,
    backgroundColor: theme.colors.surface,
  },
  button: {
    marginVertical: 8,
  },
});

export default WorkoutModeScreen; 