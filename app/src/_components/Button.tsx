import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';
import theme from '../styles/theme';

interface ButtonProps {
  mode?: 'text' | 'outlined' | 'contained' | 'elevated' | 'contained-tonal';
  onPress: () => void;
  children: React.ReactNode;
  style?: ViewStyle;
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  testID?: string;
}

const Button: React.FC<ButtonProps> = ({
  mode = 'contained',
  onPress,
  children,
  style,
  disabled = false,
  loading = false,
  icon,
  testID,
}) => {
  return (
    <PaperButton
      mode={mode}
      onPress={onPress}
      style={[styles.button, style]}
      disabled={disabled}
      loading={loading}
      icon={icon}
      testID={testID}
    >
      {children}
    </PaperButton>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: theme.roundness,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
});

export default Button; 