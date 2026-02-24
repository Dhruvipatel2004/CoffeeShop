import React from 'react';
import {
    TouchableOpacity,
    TouchableOpacityProps,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { Colors } from '../constant/Colors';
import AppText from './AppText';

interface AppButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
    variant?: 'primary' | 'secondary' | 'outline';
}

const AppButton: React.FC<AppButtonProps> = ({
    title,
    loading,
    variant = 'primary',
    style,
    ...props
}) => {
    const getBackgroundColor = () => {
        switch (variant) {
            case 'primary':
                return Colors.primary;
            case 'secondary':
                return Colors.secondary;
            case 'outline':
                return 'transparent';
            default:
                return Colors.primary;
        }
    };

    const getTextColor = () => {
        switch (variant) {
            case 'primary':
                return Colors.white;
            case 'secondary':
                return Colors.primary;
            case 'outline':
                return Colors.dark;
            default:
                return Colors.white;
        }
    };

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor: getBackgroundColor() },
                variant === 'outline' && styles.outline,
                style,
            ]}
            activeOpacity={0.7}
            disabled={loading}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <AppText variant="semiBold" color={getTextColor()} size="md">
                    {title}
                </AppText>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    outline: {
        borderWidth: 1,
        borderColor: Colors.lightGrey,
    },
});

export default AppButton;
