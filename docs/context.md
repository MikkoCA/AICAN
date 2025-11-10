# App Flow and Features Documentation

This document outlines the detailed user flow and key features of the workout app. It is designed to guide developers through the implementation process by providing a clear, step-by-step explanation of the app's structure and functionality.

## Table of Contents
1. [Overview](#overview)
2. [User Flow](#user-flow)
   - [Welcome Screen](#welcome-screen)
   - [User Sign-Up](#user-sign-up)
   - [Personalized Dashboard](#personalized-dashboard)
   - [Workout Mode](#workout-mode)
   - [Post-Workout Review](#post-workout-review)
   - [Meal Planning and Tracking](#meal-planning-and-tracking)
3. [Feature Breakdown](#feature-breakdown)
   - [Clean and Motivational Welcome Screen](#clean-and-motivational-welcome-screen)
   - [User Authentication and Sign-Up](#user-authentication-and-sign-up)
   - [Dashboard with AI-Powered Sorting](#dashboard-with-ai-powered-sorting)
   - [Workout Session Management](#workout-session-management)
   - [Real-Time Focused Training Mode](#real-time-focused-training-mode)
   - [Session Feedback and Review](#session-feedback-and-review)
   - [Workout Plan Creator](#workout-plan-creator-ai)
   - [Exercise Lister](#exercise-lister-ai)
   - [Nutrition and Meal Planning Integration](#nutrition-and-meal-planning-integration)
   - [Progressive Overload and Adaptive Workouts](#progressive-overload-and-adaptive-workouts)
   - [Detailed Analytics and Reporting](#detailed-analytics-and-reporting)
4. [Tech Stack](#tech-stack)
5. [Conclusion](#conclusion)

## Overview
The workout app is designed to offer a personalized and engaging fitness experience. Leveraging AI technology, it tailors workout routines to individual goals and supports users through each phase of their workout—from planning to execution and review. The app aims to provide a distraction-free training environment and actionable insights to improve performance over time.

## Folder Structure
/app
├── /src
│   ├── /components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── ... (shared UI components)
│   ├── /screens
│   │   ├── WelcomeScreen.tsx
│   │   ├── SignUpScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── WorkoutModeScreen.tsx
│   │   ├── PostWorkoutScreen.tsx
│   │   ├── MealTrackingScreen.tsx
│   │   ├── ChatScreen.tsx
│   │   └── AnalyticsScreen.tsx
│   ├── /services
│   │   ├── api.ts             // Supabase client configuration
│   │   ├── auth.ts            // Authentication services
│   │   ├── ai.ts              // AI/DeepSeek integration logic
│   │   └── nutrition.ts       // Image recognition and calorie estimation integration
│   ├── /navigation
│   │   ├── AppNavigator.tsx
│   │   └── AuthNavigator.tsx
│   ├── /utils
│   │   ├── helpers.ts
│   │   └── constants.ts
│   └── /styles
│       ├── theme.ts
│       └── globalStyles.ts
├── /assets
│   ├── /images
│   └── /icons
├── /database
│   └── schema.sql             // Contains the full database schema (see above)
├── /tests
│   └── ... (unit and integration tests)
├── App.tsx
├── package.json
├── tsconfig.json
└── README.md

## Database Schema

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Profiles Table (Optional for extended user info)
CREATE TABLE profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id),
    first_name TEXT,
    last_name TEXT,
    date_of_birth DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Workouts Table
CREATE TABLE workouts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    name TEXT NOT NULL,
    scheduled_date TIMESTAMP WITH TIME ZONE,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Exercises Table
CREATE TABLE exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workout_id UUID REFERENCES workouts(id),
    name TEXT NOT NULL,
    sets INTEGER,
    reps INTEGER,
    weight NUMERIC,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Workout Sessions Table
CREATE TABLE workout_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    workout_id UUID REFERENCES workouts(id),
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE,
    notes TEXT
);

-- Meals Table
CREATE TABLE meals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    meal_time TIMESTAMP WITH TIME ZONE NOT NULL,
    image_url TEXT,
    calories NUMERIC,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Nutrition Details Table
CREATE TABLE nutrition_details (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    meal_id UUID REFERENCES meals(id),
    nutrient_name TEXT,
    quantity NUMERIC
);

-- Chat Messages Table
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    message TEXT NOT NULL,
    sender TEXT CHECK (sender IN ('user', 'ai')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- AI Recommendations Table
CREATE TABLE ai_recommendations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    recommendation_type TEXT, -- e.g., 'workout_plan', 'weight_adjustment'
    data JSONB,               -- stores the recommendation details
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Progress Logs Table
CREATE TABLE progress_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    metric TEXT,              -- e.g., 'weight_lifted', 'distance_run'
    value NUMERIC,
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


## User Flow

### Welcome Screen
- **Purpose:** Introduce users to the app with a clean, visually appealing, and motivational interface.
- **Key Elements:**
  - Eye-catching design with inspirational messaging.
  - Prominent call-to-action for new users to sign up or for returning users to log in.

### User Sign-Up
- **Method:** Email-based registration.
- **Process:**
  - User provides an email address and creates a password.
  - Optional email verification to enhance security.
  - Successful registration redirects the user to their personalized dashboard.

### Personalized Dashboard
- **Purpose:** Serve as the central hub for the user's fitness journey.
- **Key Features:**
  - **AI-Powered Workout Sorting:** Routines and exercises are automatically sorted based on the user's goals and previous activity.
  - **Workout Management:** 
    - **Add New Workouts:** Quick and intuitive addition of new routines.
    - **Mark Workouts as Done:** Simple toggle or button to mark completed workouts.
    - **Edit Workout Details:** Adjust weights and other parameters as needed.
  - **AI Coach Chat:** Direct access to an AI coach for personalized advice and support.

### Workout Mode
- **Activation:** User initiates this mode when ready to start a training session.
- **Key Features:**
  - **Distraction Block:** Temporarily disables notifications to maintain focus.
  - **Timer Functionality:** Automatically starts a session timer to help track workout duration.
  - **Simplified Interface:** Minimal display elements to concentrate on training.

### Post-Workout Review
- **Purpose:** Provide users with immediate feedback and insights following a workout.
- **Key Features:**
  - **Progress Review:** Detailed summary of the workout performance, including metrics and progress over time.
  - **User Options:** Ability to start another session immediately or take a break.
  - **Data Visualization:** Optionally, charts and graphs to visualize performance trends (if applicable).

### Meal Planning and Tracking
- **Purpose:** Assist users in managing their nutrition alongside their fitness routines.
- **Key Features:**
  - **Meal and Nutrient Tracking:** Log meals, track daily nutrient intake, and monitor caloric consumption.
  - **AI-Generated Meal Plans:** Provide personalized meal plan suggestions based on workout goals and dietary preferences.
  - **Image-Based Calorie Calculation:** Users can upload meal photos for calorie estimation using image recognition technology.

## Feature Breakdown

### Clean and Motivational Welcome Screen
- **Design Considerations:**
  - Use a minimalist layout with ample whitespace.
  - Incorporate engaging visuals and motivational text.
  - Ensure the call-to-action is clear and prominent.

### User Authentication and Sign-Up
- **Security and Onboarding:**
  - Implement secure email sign-up with password protection.
  - Consider multi-factor authentication or email verification for added security.
  - Optionally include a brief onboarding tutorial for first-time users.

### Dashboard with AI-Powered Sorting
- **Personalization:**
  - Leverage AI algorithms to analyze user data and sort workout routines by relevance.
- **Interactive Elements:**
  - Provide interactive lists for workouts where users can mark as complete, add new exercises, or edit details.
  - Integrate a chat system that connects users with an AI coach for on-demand advice.

### Workout Session Management
- **Ease of Use:**
  - Ensure that adding or editing workouts is straightforward and intuitive.
  - Support real-time updates so that changes in workout parameters are immediately reflected.

### Real-Time Focused Training Mode
- **Distraction-Free Environment:**
  - Temporarily block notifications during the workout session.
- **Session Timer:**
  - Automatically start a timer to help users track the duration of their workout.
  - Optionally display the timer prominently to reinforce focus.

### Session Feedback and Review
- **Post-Session Analysis:**
  - Provide detailed feedback on performance, highlighting key metrics and areas for improvement.
  - Offer visual representations (charts or graphs) of progress over time.
- **User Decision Points:**
  - Clearly display options to either begin another session or take a well-deserved break.

### Workout Plan Creator
- **Functionality:**
  - Automatically generate personalized workout plans based on user goals, preferences, and fitness level.
  - Adapt plans dynamically as users progress or as their goals change.
- **User Interaction:**
  - Allow users to input specific goals or constraints to tailor the workout plan further.
  - Provide options to modify or regenerate plans as needed.

### Exercise Lister
- **Functionality:**
  - Generate a list of exercises tailored to the user's current workout plan and goals.
  - Suggest alternative exercises to accommodate equipment availability or user preferences.
- **User Interaction:**
  - Enable users to explore detailed descriptions and demonstrations of each exercise.
  - Allow users to save favorite exercises for quick access in future sessions.

### Nutrition and Meal Planning Integration
- **Meal and Nutrient Tracking:** Tools to log meals, track daily nutrient intake, and monitor caloric consumption.
- **AI-Generated Meal Plans:** Personalized meal plan suggestions tailored to the user's workout goals, dietary restrictions, and preferences.
- **Image-Based Calorie Calculation:** 
  - **Feature Overview:** Users can upload a photo of their meal, and the app uses image recognition to estimate calorie content.
  - **Benefits:** This streamlines logging and provides a more intuitive way to track nutritional intake.

### Progressive Overload and Adaptive Workouts
- **Historical Data Analysis:** Leverages past workout data to adjust workout intensity and difficulty dynamically.
- **AI-Powered Weight Recommendations:**
  - **Feature Overview:** Based on performance trends, the app uses AI to suggest new weights for exercises.
  - **Benefits:** Ensures that users progressively challenge themselves while minimizing the risk of overtraining.

### Detailed Analytics and Reporting
- **Advanced Visualizations:** Interactive charts and graphs that track progress over time and highlight key performance metrics.
- **Comprehensive Performance Reports:** Detailed summaries of workout sessions, including historical trends and progress insights.
- **AI-Driven Analysis:**
  - **Feature Overview:** The app employs AI to analyze performance data, providing actionable insights and suggestions for improvement.
  - **Benefits:** Empowers users with data-driven feedback to optimize their training and achieve their fitness goals more effectively.

## Tech Stack
- **Frontend:** React Native with TypeScript, Expo, and Expo Router
- **Backend/Database:** Supabase
- **UI Framework:** React Native Paper
- **AI Processing:** DeepSeek

## Conclusion
This documentation provides a comprehensive guide to the app's flow and features. The design emphasizes personalization, ease of use, and focus during workouts, ensuring that users are motivated and supported throughout their fitness journey. Developers can use this guide as a blueprint to implement each component effectively, ensuring a smooth and engaging user experience.
