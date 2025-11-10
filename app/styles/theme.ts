import { MD3LightTheme } from 'react-native-paper';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#007BFF',
    secondary: '#6c757d',
    accent: '#28a745',
    background: '#f8f9fa',
    surface: '#ffffff',
    text: '#212529',
    error: '#dc3545',
    success: '#28a745',
    placeholder: '#6c757d',
  },
  roundness: 8,
};

export default theme; 