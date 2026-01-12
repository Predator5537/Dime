import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import { COLORS, SIZES } from '../../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserStore } from '../../store/useUserStore';

// Note: Navigating to Main Stack which expects NavigatorScreenParams, 
// so we cast to any or define composite type properly. 
// For simplicity in MVP, we can simple replace the stack.

export const PreTestScreen = () => {
    // Force casting for root nav
    const navigation = useNavigation<any>();

    const handleComplete = () => {
        // Complete onboarding and switch to Main stack
        useUserStore.getState().completeOnboarding();
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Let's find your level!</Text>
                <Text style={styles.subtitle}>(This is a placeholder for the Pre-Test)</Text>

                <View style={styles.card}>
                    <Text style={styles.question}>Usually, this would be a 5 minute quiz.</Text>
                </View>

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleComplete}
                >
                    <Text style={styles.buttonText}>START LEARNING</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
    },
    content: {
        padding: SIZES.padding,
        alignItems: 'center',
    },
    title: {
        fontSize: SIZES.h1,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: SIZES.body,
        color: COLORS.textSecondary,
        marginBottom: 32,
        textAlign: 'center',
    },
    card: {
        padding: 32,
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radius,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    question: {
        fontSize: SIZES.h3,
        textAlign: 'center',
    },
    button: {
        backgroundColor: COLORS.primary,
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderRadius: SIZES.radius,
        width: '100%',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 0,
        elevation: 4,
    },
    buttonText: {
        color: '#FFF',
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        letterSpacing: 1,
    }
});
