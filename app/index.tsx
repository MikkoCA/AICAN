import React from 'react';
import { Redirect } from 'expo-router';

export default function Index() {
  // Redirect to the welcome screen as the initial entry point
  return <Redirect href="/welcome" />;
} 