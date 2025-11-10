import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { Text, FAB, Avatar, Divider, List, IconButton, Badge } from 'react-native-paper';
import { useRouter } from 'expo-router';
import Card from '../_components/Card';
import globalStyles from '../styles/globalStyles';
import theme from '../styles/theme';
import { getCurrentUser, signOut } from '../services/auth';

// Mock data for workouts
const mockWorkouts = [
  {
    id: '1',
    name: 'Full Body Strength',
    scheduled_date: new Date().toISOString(),
    is_completed: false,
    exercises: [
      { name: 'Squats', sets: 3, reps: 12 },
      { name: 'Push-ups', sets: 3, reps: 15 },
      { name: 'Deadlifts', sets: 3, reps: 10 },
    ],
  },
  {
    id: '2',
    name: 'Upper Body Focus',
    scheduled_date: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
    is_completed: false,
    exercises: [
      { name: 'Bench Press', sets: 3, reps: 8 },
      { name: 'Pull-ups', sets: 3, reps: 8 },
      { name: 'Shoulder Press', sets: 3, reps: 10 },
    ],
  },
  {
    id: '3',
    name: 'Cardio Session',
    scheduled_date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    is_completed: true,
    exercises: [
      { name: 'Running', sets: 1, reps: 1, duration: '30 min' },
      { name: 'Jump Rope', sets: 3, reps: 1, duration: '5 min' },
      { name: 'Burpees', sets: 3, reps: 15 },
    ],
  },
];

// Mock data for stats
const mockStats = {
  streak: 5,
  monthlyWorkouts: 12,
  totalWorkouts: 47,
  caloriesBurned: 8750,
};

const DashboardScreen = () => {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [workouts, setWorkouts] = useState(mockWorkouts);
  const [stats, setStats] = useState(mockStats);
  const [userName, setUserName] = useState('');
  
  // Get today's workout if available
  const todayWorkout = workouts.find(workout => {
    const workoutDate = new Date(workout.scheduled_date).toDateString();
    const today = new Date().toDateString();
    return workoutDate === today && !workout.is_completed;
  });

  useEffect(() => {
    const checkAuth = async () => {
      const { user, error } = await getCurrentUser();
      
      if (error || !user) {
        router.replace('/');
        return;
      }
      
      // Set username from email (in a real app, you might get this from a profile table)
      if (user.email) {
        const name = user.email.split('@')[0];
        setUserName(name.charAt(0).toUpperCase() + name.slice(1));
      }
    };
    
    checkAuth();
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    
    // In a real app, you would fetch fresh data here
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleLogout = async () => {
    await signOut();
    router.replace('/');
  };

  const handleStartWorkout = (workoutId: string) => {
    router.push({
      pathname: '/workout-mode',
      params: { workoutId },
    });
  };

  const handleEditWorkout = (workoutId: string) => {
    // Navigate to workout edit screen (not implemented in this basic version)
    console.log('Edit workout:', workoutId);
  };

  const handleToggleComplete = (workoutId: string) => {
    setWorkouts((prevWorkouts) =>
      prevWorkouts.map((workout) =>
        workout.id === workoutId
          ? { ...workout, is_completed: !workout.is_completed }
          : workout
      )
    );
  };

  const navigateToMealTracking = () => {
    router.push('/meal-tracking');
  };

  const navigateToChat = () => {
    router.push('/chat');
  };

  const navigateToAnalytics = () => {
    router.push('/analytics');
  };

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {userName}</Text>
            <Text style={styles.subtitle}>
              {todayWorkout 
                ? "You have a workout scheduled today!"
                : "No workouts scheduled for today."}
            </Text>
          </View>
          <TouchableOpacity onPress={handleLogout}>
            <Avatar.Text
              size={40}
              label={userName.charAt(0).toUpperCase()}
              color={theme.colors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Stats Overview */}
        <Card style={styles.statsCard}>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.streak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.monthlyWorkouts}</Text>
              <Text style={styles.statLabel}>This Month</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.totalWorkouts}</Text>
              <Text style={styles.statLabel}>Total Workouts</Text>
            </View>
          </View>
        </Card>

        {/* Today's Workout */}
        {todayWorkout && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Today's Workout</Text>
            </View>
            
            <Card style={styles.todayCard}>
              <View style={styles.workoutHeader}>
                <View style={styles.workoutInfo}>
                  <Text style={styles.workoutName}>{todayWorkout.name}</Text>
                  <Text style={styles.workoutDate}>
                    {new Date(todayWorkout.scheduled_date).toLocaleDateString()}
                  </Text>
                </View>
                <Badge style={styles.exerciseBadge}>
                  {`${todayWorkout.exercises.length} exercises`}
                </Badge>
              </View>
              
              <Divider style={styles.divider} />
              
              <List.Section>
                {todayWorkout.exercises.slice(0, 2).map((exercise, index) => (
                  <List.Item
                    key={`${todayWorkout.id}-${index}`}
                    title={exercise.name}
                    description={`${exercise.sets} sets × ${exercise.reps} reps${
                      exercise.duration ? ` (${exercise.duration})` : ''
                    }`}
                    left={props => <List.Icon {...props} icon="dumbbell" />}
                  />
                ))}
                
                {todayWorkout.exercises.length > 2 && (
                  <Text style={styles.moreExercises}>
                    +{todayWorkout.exercises.length - 2} more exercises
                  </Text>
                )}
              </List.Section>
              
              <TouchableOpacity
                style={styles.startButton}
                onPress={() => handleStartWorkout(todayWorkout.id)}
              >
                <Text style={styles.startButtonText}>
                  Start Workout
                </Text>
              </TouchableOpacity>
            </Card>
          </>
        )}

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionItem} onPress={navigateToChat}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.primary }]}>
              <IconButton icon="chat" size={24} iconColor="white" />
            </View>
            <Text style={styles.actionText}>AI Coach</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionItem} onPress={navigateToMealTracking}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.secondary }]}>
              <IconButton icon="food-apple" size={24} iconColor="white" />
            </View>
            <Text style={styles.actionText}>Meals</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionItem} onPress={navigateToAnalytics}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.accent }]}>
              <IconButton icon="chart-line" size={24} iconColor="white" />
            </View>
            <Text style={styles.actionText}>Progress</Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming Workouts */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Workouts</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {workouts.map((workout) => (
          <Card key={workout.id} style={styles.workoutCard}>
            <View style={styles.workoutHeader}>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName}>{workout.name}</Text>
                <Text style={styles.workoutDate}>
                  {new Date(workout.scheduled_date).toLocaleDateString()}
                </Text>
              </View>
              <View style={styles.workoutActions}>
                <IconButton
                  icon={workout.is_completed ? 'check-circle' : 'circle-outline'}
                  iconColor={workout.is_completed ? theme.colors.success : theme.colors.placeholder}
                  size={24}
                  onPress={() => handleToggleComplete(workout.id)}
                />
                <IconButton
                  icon="pencil"
                  size={24}
                  onPress={() => handleEditWorkout(workout.id)}
                />
              </View>
            </View>
            
            <Divider style={styles.divider} />
            
            <List.Section>
              {workout.exercises.slice(0, 3).map((exercise, index) => (
                <List.Item
                  key={`${workout.id}-${index}`}
                  title={exercise.name}
                  description={`${exercise.sets} sets × ${exercise.reps} reps${
                    exercise.duration ? ` (${exercise.duration})` : ''
                  }`}
                  left={props => <List.Icon {...props} icon="dumbbell" />}
                />
              ))}
              
              {workout.exercises.length > 3 && (
                <Text style={styles.moreExercises}>
                  +{workout.exercises.length - 3} more exercises
                </Text>
              )}
            </List.Section>
            
            <TouchableOpacity
              style={[
                styles.startButton,
                workout.is_completed && styles.startButtonDisabled,
              ]}
              onPress={() => handleStartWorkout(workout.id)}
              disabled={workout.is_completed}
            >
              <Text
                style={[
                  styles.startButtonText,
                  workout.is_completed && styles.startButtonTextDisabled,
                ]}
              >
                {workout.is_completed ? 'Completed' : 'Start Workout'}
              </Text>
            </TouchableOpacity>
          </Card>
        ))}

        {/* Spacer for FAB */}
        <View style={{ height: 80 }} />
      </ScrollView>
      
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => console.log('Add new workout')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80, // Extra padding for FAB
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.text,
    opacity: 0.7,
  },
  statsCard: {
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: theme.colors.text,
    opacity: 0.7,
  },
  statDivider: {
    width: 1,
    height: '80%',
    backgroundColor: 'rgba(0,0,0,0.1)',
    alignSelf: 'center',
  },
  todayCard: {
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  actionItem: {
    alignItems: 'center',
    width: '30%',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    color: theme.colors.text,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  seeAllText: {
    fontSize: 14,
    color: theme.colors.primary,
  },
  workoutCard: {
    marginBottom: 16,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 8,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  workoutDate: {
    fontSize: 14,
    color: theme.colors.text,
    opacity: 0.7,
  },
  workoutActions: {
    flexDirection: 'row',
  },
  divider: {
    marginHorizontal: 16,
  },
  moreExercises: {
    fontSize: 14,
    color: theme.colors.primary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  exerciseBadge: {
    backgroundColor: theme.colors.primary,
    color: 'white',
  },
  startButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: theme.roundness,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  startButtonDisabled: {
    backgroundColor: theme.colors.placeholder,
  },
  startButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  startButtonTextDisabled: {
    opacity: 0.7,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.primary,
  },
});

export default DashboardScreen; 