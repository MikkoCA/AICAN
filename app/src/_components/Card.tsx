import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Card as PaperCard, Text, IconButton } from 'react-native-paper';
import theme from '../styles/theme';

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  leftIcon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  testID?: string;
}

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  style,
  onPress,
  leftIcon,
  rightIcon,
  onRightIconPress,
  testID,
}) => {
  return (
    <PaperCard
      style={[styles.card, style]}
      onPress={onPress}
      testID={testID}
    >
      {(title || subtitle) && (
        <PaperCard.Title
          title={title}
          subtitle={subtitle}
          left={leftIcon ? (props) => <PaperCard.Cover {...props} source={{ uri: leftIcon }} style={styles.icon} /> : undefined}
          right={
            rightIcon && onRightIconPress
              ? (props) => (
                  <IconButton
                    icon={rightIcon}
                    onPress={onRightIconPress}
                    {...props}
                  />
                )
              : undefined
          }
        />
      )}
      <PaperCard.Content style={styles.content}>{children}</PaperCard.Content>
    </PaperCard>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    borderRadius: theme.roundness,
    backgroundColor: theme.colors.surface,
  },
  content: {
    paddingVertical: 8,
  },
  icon: {
    width: 40,
    height: 40,
  },
});

export default Card; 