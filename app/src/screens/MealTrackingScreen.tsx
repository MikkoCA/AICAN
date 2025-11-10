import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, IconButton, Card, FAB, List, Divider } from 'react-native-paper';
import { useRouter } from 'expo-router';
import globalStyles from '../styles/globalStyles';
import theme from '../styles/theme';

// Mock data for meals
const mockMeals = [
  {
    id: '1',
    title: 'Breakfast',
    time: '8:30 AM',
    calories: 450,
    foods: ['Oatmeal with berries', 'Greek yogurt', 'Coffee']
  },
  {
    id: '2',
    title: 'Lunch',
    time: '12:45 PM',
    calories: 680,
    foods: ['Grilled chicken salad', 'Whole grain bread', 'Apple']
  },
  {
    id: '3',
    title: 'Snack',
    time: '4:00 PM',
    calories: 200,
    foods: ['Protein shake', 'Almonds']
  }
];

const MealTrackingScreen = () => {
  const router = useRouter();
  const [meals, setMeals] = useState(mockMeals);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => router.back()}
        />
        <Text style={styles.title}>Meal Tracking</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Today's Summary</Text>
        <View style={styles.summaryStats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>1,330</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>120g</Text>
            <Text style={styles.statLabel}>Protein</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>45g</Text>
            <Text style={styles.statLabel}>Fat</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>130g</Text>
            <Text style={styles.statLabel}>Carbs</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Your Meals</Text>
        
        {meals.map(meal => (
          <Card key={meal.id} style={styles.mealCard}>
            <Card.Content>
              <View style={styles.mealHeader}>
                <View>
                  <Text style={styles.mealTitle}>{meal.title}</Text>
                  <Text style={styles.mealTime}>{meal.time}</Text>
                </View>
                <Text style={styles.calories}>{meal.calories} cal</Text>
              </View>
              
              <Divider style={styles.divider} />
              
              <List.Section>
                {meal.foods.map((food, index) => (
                  <List.Item
                    key={index}
                    title={food}
                    left={props => <List.Icon {...props} icon="food" />}
                  />
                ))}
              </List.Section>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
      
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => console.log('Add new meal')}
      />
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
  summaryCard: {
    backgroundColor: theme.colors.primary,
    padding: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  statLabel: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 16,
    color: theme.colors.text,
  },
  mealCard: {
    marginBottom: 16,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  mealTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  mealTime: {
    fontSize: 14,
    color: theme.colors.text,
    opacity: 0.7,
  },
  calories: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  divider: {
    marginVertical: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.primary,
  },
});

export default MealTrackingScreen; 