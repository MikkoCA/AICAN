import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, IconButton, Card, List } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router';
import globalStyles from '../styles/globalStyles';
import theme from '../styles/theme';
import Button from '../_components/Button';

const PostWorkoutScreen = () => {
  const router = useRouter();
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => router.push('/dashboard')}
        />
        <Text style={styles.title}>Workout Summary</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.subtitle}>Session ID: {sessionId}</Text>
        
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Great Job!</Text>
            <Text style={styles.cardSubtitle}>You've completed your workout</Text>
            
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>45</Text>
                <Text style={styles.statLabel}>Minutes</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>5</Text>
                <Text style={styles.statLabel}>Exercises</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>15</Text>
                <Text style={styles.statLabel}>Sets</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        <Text style={[styles.subtitle, { marginTop: 24 }]}>Workout Details</Text>
        
        <Card style={styles.card}>
          <Card.Content>
            <List.Section>
              <List.Item
                title="Squats"
                description="3 sets × 10 reps × 135 lbs"
                left={props => <List.Icon {...props} icon="dumbbell" />}
              />
              <List.Item
                title="Bench Press"
                description="3 sets × 8 reps × 155 lbs"
                left={props => <List.Icon {...props} icon="dumbbell" />}
              />
              <List.Item
                title="Deadlift"
                description="3 sets × 6 reps × 225 lbs"
                left={props => <List.Icon {...props} icon="dumbbell" />}
              />
            </List.Section>
          </Card.Content>
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <Button 
          mode="contained"
          onPress={() => router.push('/dashboard')}
          style={styles.button}
        >
          Back to Dashboard
        </Button>
        <Button 
          mode="outlined"
          onPress={() => console.log('Share workout')}
          style={styles.button}
          icon="share"
        >
          Share Results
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
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  statLabel: {
    fontSize: 14,
    color: theme.colors.text,
    opacity: 0.7,
  },
  footer: {
    padding: 16,
    backgroundColor: theme.colors.surface,
  },
  button: {
    marginVertical: 8,
  },
});

export default PostWorkoutScreen; 