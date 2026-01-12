import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserStore } from '../../store/useUserStore';
import { COLORS, SIZES } from '../../constants/theme';
import { Settings, Flame, Zap } from 'lucide-react-native';

const BADGES = [
    { id: 'first_lesson', title: 'First Steps', image: '🎯', condition: (state: any) => state.completedLessons.length >= 1 },
    { id: 'streak_3', title: 'On Fire', image: '🔥', condition: (state: any) => state.streak >= 3 },
    { id: 'scholar', title: 'Scholar', image: '🎓', condition: (state: any) => state.xp >= 100 },
];

export const ProfileScreen = () => {
    const userState = useUserStore();
    const { xp, streak, resetProgress } = userState;

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}></Text>
                <TouchableOpacity onPress={() => console.log('Settings')}>
                    <Settings color={COLORS.text} size={24} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>

                <Text style={styles.screenTitle}>Profile & progress</Text>

                {/* Large Stats Row */}
                <View style={styles.statsContainer}>
                    <View style={styles.largeStat}>
                        <View style={styles.statIconCircle}>
                            <Flame size={48} color={COLORS.streak} fill={COLORS.streak} />
                        </View>
                        <View style={styles.statTextContainer}>
                            <Text style={styles.statLabel}>Streak</Text>
                            <Text style={styles.statValue}>{streak} Days</Text>
                        </View>
                    </View>

                    <View style={styles.largeStat}>
                        <View style={[styles.statIconCircle, { borderColor: COLORS.xp }]}>
                            <Zap size={48} color={COLORS.xp} fill={COLORS.xp} />
                        </View>
                        <View style={styles.statTextContainer}>
                            <Text style={styles.statLabel}>Points</Text>
                            <Text style={styles.statValue}>{xp} Points</Text>
                        </View>
                    </View>
                </View>

                {/* Skills to Review Section */}
                <Text style={styles.sectionTitle}>Skills to review</Text>
                <View style={styles.skillsRow}>
                    <View style={styles.skillCard}>
                        <View style={styles.miniMapIcon}>
                            <Text>📍</Text>
                        </View>
                    </View>
                    <View style={styles.skillCard}>
                        <View style={styles.miniMapIcon}>
                            <Text>📍</Text>
                        </View>
                    </View>
                </View>

                {/* Badges / Achievements */}
                <Text style={styles.sectionTitle}>Achievements</Text>
                <View style={styles.badgesRow}>
                    {BADGES.map(badge => (
                        <View key={badge.id} style={styles.badgeItem}>
                            <Text style={{ fontSize: 24 }}>{badge.image}</Text>
                        </View>
                    ))}
                </View>

                <TouchableOpacity style={styles.resetButton} onPress={resetProgress}>
                    <Text style={styles.resetText}>RESET DEMO</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E3F2FD', // Light Blue bg from ref
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        padding: SIZES.padding,
    },
    headerTitle: {},
    content: {
        padding: SIZES.padding,
    },
    screenTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 32,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 16,
        marginBottom: 40,
    },
    largeStat: {
        flex: 1,
        alignItems: 'center',
    },
    statIconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: COLORS.streak, // Default
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    statTextContainer: {
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    statValue: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
        color: COLORS.text,
    },
    skillsRow: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 40,
    },
    skillCard: {
        width: 80,
        height: 80,
        backgroundColor: '#FFF',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E3F2FD',
    },
    miniMapIcon: {
        // placeholder
    },
    badgesRow: {
        flexDirection: 'row',
        gap: 16,
        flexWrap: 'wrap',
    },
    badgeItem: {
        width: 60,
        height: 60,
        backgroundColor: '#FFF',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E0E0E0'
    },
    resetButton: {
        marginTop: 40,
        alignSelf: 'center',
        padding: 10
    },
    resetText: {
        color: COLORS.textSecondary,
        fontWeight: 'bold',
        fontSize: 10
    }
});
