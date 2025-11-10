import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TextInput as RNTextInput } from 'react-native';
import { Text, IconButton, Avatar, Divider } from 'react-native-paper';
import { useRouter } from 'expo-router';
import globalStyles from '../styles/globalStyles';
import theme from '../styles/theme';
import Button from '../_components/Button';

// Mock data for chat messages
const initialMessages = [
  {
    id: '1',
    text: 'Hello! I\'m your AI fitness coach. How can I help you today?',
    sender: 'ai',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '2',
    text: 'I want to improve my squat form. Any tips?',
    sender: 'user',
    timestamp: new Date(Date.now() - 3500000).toISOString(),
  },
  {
    id: '3',
    text: 'Great question! Here are some tips for improving your squat form:\n\n1. Keep your chest up and back straight\n2. Push your knees out in line with your toes\n3. Descend until your thighs are parallel to the ground\n4. Push through your heels when rising\n\nWould you like me to explain any of these in more detail?',
    sender: 'ai',
    timestamp: new Date(Date.now() - 3400000).toISOString(),
  },
];

const ChatScreen = () => {
  const router = useRouter();
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const inputRef = useRef<RNTextInput>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    
    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: input.trim(),
      sender: 'user',
      timestamp: new Date().toISOString(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    // Simulate AI response after a delay
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: `I'm your AI fitness coach. I'll help you with: "${input.trim()}" soon. For now, this is a placeholder response.`,
        sender: 'ai',
        timestamp: new Date().toISOString(),
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => router.back()}
        />
        <Text style={styles.title}>AI Fitness Coach</Text>
        <IconButton
          icon="refresh"
          size={24}
          onPress={() => console.log('Reset conversation')}
        />
      </View>

      <ScrollView 
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        <View style={styles.welcomeContainer}>
          <Avatar.Icon 
            size={80} 
            icon="robot" 
            color="white"
            style={{ backgroundColor: theme.colors.primary }}
          />
          <Text style={styles.welcomeTitle}>Your AI Fitness Coach</Text>
          <Text style={styles.welcomeSubtitle}>
            Ask me anything about workouts, nutrition, or fitness goals.
          </Text>
        </View>

        {messages.map((message, index) => (
          <View 
            key={message.id}
            style={[
              styles.messageBubble,
              message.sender === 'user' ? styles.userBubble : styles.aiBubble
            ]}
          >
            <Text style={styles.messageText}>{message.text}</Text>
            <Text style={styles.timestampText}>{formatTime(message.timestamp)}</Text>
          </View>
        ))}

        {isTyping && (
          <View style={[styles.messageBubble, styles.aiBubble]}>
            <Text style={styles.messageText}>Typing...</Text>
          </View>
        )}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        style={styles.inputContainer}
      >
        <View style={styles.inputRow}>
          <RNTextInput
            ref={inputRef}
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Type your message..."
            placeholderTextColor={theme.colors.placeholder}
            multiline
          />
          <IconButton
            icon="send"
            size={24}
            disabled={!input.trim() || isTyping}
            onPress={sendMessage}
            style={styles.sendButton}
          />
        </View>
      </KeyboardAvoidingView>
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
  welcomeContainer: {
    alignItems: 'center',
    marginVertical: 24,
    paddingHorizontal: 16,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: theme.colors.text,
    opacity: 0.7,
    textAlign: 'center',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 24,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  userBubble: {
    backgroundColor: theme.colors.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: theme.colors.surface,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    color: (props) => props.style.includes(styles.userBubble) ? 'white' : theme.colors.text,
  },
  timestampText: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 4,
    alignSelf: 'flex-end',
    color: (props) => props.style.includes(styles.userBubble) ? 'white' : theme.colors.text,
  },
  inputContainer: {
    padding: 8,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 120,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 16,
    color: theme.colors.text,
  },
  sendButton: {
    margin: 0,
  },
});

export default ChatScreen; 