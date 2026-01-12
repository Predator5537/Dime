import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../types/navigation';
import { COLORS, SIZES } from '../../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserStore } from '../../store/useUserStore';

type NavigationProp = StackNavigationProp<AuthStackParamList, 'Questionnaire'>;

const QUESTIONS = [
    {
        id: 'goal',
        title: "What's your main goal?",
        options: [
            { id: 'basics', label: "Learn the basics", icon: "📚" },
            { id: 'debt', label: "Get out of debt", icon: "💸" },
            { id: 'save', label: "Start saving", icon: "🏦" },
        ]
    },
    {
        id: 'knowledge',
        title: "How much do you know about finance?",
        options: [
            { id: 'low', label: "Very little", icon: "🥚" },
            { id: 'med', label: "Some basics", icon: "🐣" },
            { id: 'high', label: "I'm pretty confident", icon: "🦅" },
        ]
    }
];

export const QuestionnaireScreen = () => {
    const navigation = useNavigation<NavigationProp>();
    const [step, setStep] = useState(0);
    // Store answers here if needed, or in Zustand

    const currentQ = QUESTIONS[step];

    const handleSelect = (optionId: string) => {
        // Save selection logic here
        if (step < QUESTIONS.length - 1) {
            setStep(step + 1);
        } else {
            navigation.navigate('PreTest');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${((step + 1) / QUESTIONS.length) * 100}%` }]} />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.question}>{currentQ.title}</Text>

                <View style={styles.options}>
                    {currentQ.options.map((opt) => (
                        <TouchableOpacity
                            key={opt.id}
                            style={styles.optionCard}
                            onPress={() => handleSelect(opt.id)}
                        >
                            <Text style={styles.optionIcon}>{opt.icon}</Text>
                            <Text style={styles.optionLabel}>{opt.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            <TouchableOpacity style={styles.skipButton} onPress={() => navigation.navigate('PreTest')}>
                <Text style={styles.skipText}>SKIP</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        padding: SIZES.padding,
    },
    progressBar: {
        height: 10,
        backgroundColor: COLORS.border,
        borderRadius: 5,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
    },
    content: {
        flex: 1,
        padding: SIZES.padding,
        justifyContent: 'center',
    },
    question: {
        fontSize: SIZES.h2,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SIZES.padding * 2,
        textAlign: 'center',
    },
    options: {
        gap: 16,
    },
    optionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SIZES.padding,
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radius,
        borderWidth: 2,
        borderColor: COLORS.border,
        // Add shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    optionIcon: {
        fontSize: 24,
        marginRight: 16,
    },
    optionLabel: {
        fontSize: SIZES.body,
        fontWeight: '600',
        color: COLORS.text,
    },
    skipButton: {
        padding: SIZES.padding,
        alignItems: 'center',
    },
    skipText: {
        color: COLORS.textSecondary,
        fontWeight: 'bold',
    }
});
