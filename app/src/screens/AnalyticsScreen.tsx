import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, IconButton, Card, Chip } from 'react-native-paper';
import { useRouter } from 'expo-router';
import globalStyles from '../styles/globalStyles';
import theme from '../styles/theme';

// Placeholder for chart components
// In a real app, you would import a charting library like react-native-chart-kit
const PlaceholderChart = ({ type }: { type: string }) => (
  <View style={styles.placeholderChart}>
    <Text style={styles.placeholderText}>{type} Chart Placeholder</Text>
    <Text style={styles.placeholderSubtext}>
      In the actual app, this would be a {type.toLowerCase()} chart showing your progress
    </Text>
  </View>
);

const AnalyticsScreen = () => {
  const router = useRouter();
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const periods = [
    { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' },
    { label: '3 Months', value: '3months' },
    { label: 'Year', value: 'year' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => router.back()}
        />
        <Text style={styles.title}>Analytics & Progress</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <Chip
              key={period.value}
              selected={selectedPeriod === period.value}
              onPress={() => setSelectedPeriod(period.value)}
              style={styles.chip}
              selectedColor={theme.colors.primary}
            >
              {period.label}
            </Chip>
          ))}
        </View>

        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Workout Summary</Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Workouts</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>8.5h</Text>
                <Text style={styles.statLabel}>Total Time</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Avg. per Week</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Workout Frequency</Text>
            <PlaceholderChart type="Bar" />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Strength Progress</Text>
            <Text style={styles.cardSubtitle}>Bench Press 1RM</Text>
            <PlaceholderChart type="Line" />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Body Measurements</Text>
            <Text style={styles.cardSubtitle}>Weight (lbs)</Text>
            <PlaceholderChart type="Line" />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Nutrition Trends</Text>
            <Text style={styles.cardSubtitle}>Daily Calorie Intake</Text>
            <PlaceholderChart type="Area" />
          </Card.Content>
        </Card>

        <View style={styles.spacer} />
      </ScrollView>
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
  periodSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  chip: {
    marginRight: 8,
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: theme.colors.text,
  },
  cardSubtitle: {
    fontSize: 14,
    marginBottom: 8,
    color: theme.colors.text,
    opacity: 0.7,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  statLabel: {
    fontSize: 14,
    color: theme.colors.text,
    opacity: 0.7,
  },
  placeholderChart: {
    height: 200,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  placeholderText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: theme.colors.text,
    opacity: 0.7,
    textAlign: 'center',
  },
  spacer: {
    height: 40,
  },
});

export default AnalyticsScreen; 