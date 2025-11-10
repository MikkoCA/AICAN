import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';
import theme from '../styles/theme';
import logo from '../assets/images/logo.png';

const WelcomeScreen = () => {
  const router = useRouter();

  const navigateToSignUp = () => {
    console.log('Navigating to sign up');
    router.push('/signup');
  };

  const navigateToSignIn = () => {
    console.log('Navigating to sign in');
    router.push('/signin');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image source={logo} style={styles.logo} />
        <Text style={styles.subtitle}>Your AI-Powered Fitness Coach</Text>
        
        <View style={styles.buttonContainer}>
          <Button 
            mode="contained" 
            onPress={navigateToSignUp}
            style={styles.button}
          >
            Get Started
          </Button>
          
          <Button 
            mode="outlined" 
            onPress={navigateToSignIn}
            style={styles.button}
          >
            Sign In
          </Button>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  subtitle: {
    fontSize: 18,
    color: theme.colors.text,
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
  },
  button: {
    marginVertical: 8,
    paddingVertical: 8,
  },
});

export default WelcomeScreen; 