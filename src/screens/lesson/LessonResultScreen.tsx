import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigation';
import { COLORS, SIZES } from '../../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserStore } from '../../store/useUserStore';

type ResultRouteProp = RouteProp<RootStackParamList, 'LessonResult'>;

export const LessonResultScreen = () => {
    const route = useRoute<ResultRouteProp>();
    const navigation = useNavigation<any>();
    const { lessonId, xpEarned, correctCount, totalQuestions } = route.params;

    const { addXp, completeLesson } = useUserStore();

    useEffect(() => {
        // Commit results to store
        addXp(xpEarned);
        completeLesson(lessonId);
    }, []); // Run once

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.emoji}>🎉</Text>
                <Text style={styles.title}>Lesson Complete!</Text>

                <View style={styles.statCard}>
                    <Text style={styles.statLabel}>XP Earned</Text>
                    <Text style={styles.statValue}>+{xpEarned}</Text>
                </View>

                <View style={styles.statCard}>
                    <Text style={styles.statLabel}>Score</Text>
                    <Text style={styles.statValue}>{correctCount} / {totalQuestions}</Text>
                </View>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate('Main')} // Go back to tabs
            >
                <Text style={styles.buttonText}>CONTINUE</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: SIZES.padding,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emoji: {
        fontSize: 80,
        marginBottom: 20,
    },
    title: {
        fontSize: SIZES.h1,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 40,
    },
    statCard: {
        backgroundColor: COLORS.surface,
        width: '100%',
        padding: 20,
        borderRadius: SIZES.radius,
        borderWidth: 2,
        borderColor: COLORS.border,
        marginBottom: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statLabel: {
        fontSize: SIZES.h3,
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    statValue: {
        fontSize: SIZES.h2,
        color: COLORS.warning,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: COLORS.primary,
        height: 50,
        borderRadius: SIZES.radius,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: 1,
    }
});
