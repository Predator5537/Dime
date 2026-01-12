import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    style?: ViewStyle;
    textStyle?: TextStyle;
    variant?: 'primary' | 'secondary';
    disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    style,
    textStyle,
    variant = 'primary',
    disabled = false
}) => {
    const isPrimary = variant === 'primary';

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isPrimary ? styles.primary : styles.secondary,
                disabled && styles.disabled,
                style
            ]}
            onPress={onPress}
            activeOpacity={0.8}
            disabled={disabled}
        >
            <Text style={[
                styles.text,
                isPrimary ? styles.textPrimary : styles.textSecondary,
                textStyle
            ]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: 24,
        marginVertical: 8,
        // Duolingo-style bottom shadow
        shadowColor: 'rgba(0,0,0,0.2)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 0,
        elevation: 4,
    },
    primary: {
        backgroundColor: COLORS.primary,
        borderBottomWidth: 4,
        borderBottomColor: COLORS.primaryDark,
    },
    secondary: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: COLORS.border,
        borderBottomWidth: 4,
        borderBottomColor: COLORS.border,
    },
    disabled: {
        backgroundColor: COLORS.locked,
        borderColor: COLORS.locked,
        borderBottomColor: 'rgba(0,0,0,0.1)',
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold',
        fontFamily: 'System',
    },
    textPrimary: {
        color: '#FFFFFF',
    },
    textSecondary: {
        color: COLORS.primary,
    },
});
