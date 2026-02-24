import React from 'react';
import { Text, TextProps } from 'react-native';
import { Typography } from '../constant/Typography';
import { Colors } from '../constant/Colors';

interface AppTextProps extends TextProps {
  variant?: 'regular' | 'medium' | 'semiBold' | 'bold' | 'extrabold' | 'light';
  size?: keyof typeof Typography.fontSize;
  color?: string;
}

const AppText: React.FC<AppTextProps> = ({
  children,
  style,
  variant = 'regular',
  size = 'md',
  color = Colors.dark,
  ...props
}) => {
  const getFontFamily = () => {
    switch (variant) {
      case 'medium':
        return Typography.fontFamily.medium;
      case 'semiBold':
        return Typography.fontFamily.semiBold;
      case 'bold':
        return Typography.fontFamily.bold;
      case 'extrabold':
        return Typography.fontFamily.extrabold;
      case 'light':
        return Typography.fontFamily.light;
      default:
        return Typography.fontFamily.regular;
    }
  };

  return (
    <Text
      style={[
        {
          fontFamily: getFontFamily(),
          fontSize: Typography.fontSize[size],
          color,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

export default AppText;