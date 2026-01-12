import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { Flame, Star } from 'lucide-react-native';

interface GamificationHeaderProps {
    streak: number;
    points: number;
}

export const GamificationHeader: React.FC<GamificationHeaderProps> = ({ streak, points }) => {
    return (
        <View style={styles.container}>
            <View style={styles.statContainer}>
                <Flame color={COLORS.error} size={24} fill={COLORS.error} />
                <View style={styles.textContainer}>
                    <Text style={styles.label}>Daily Trailblaze</Text>
                    <Text style={styles.value}>{streak} Days</Text>
                </View>
            </View>

            <View style={styles.statContainer}>
                <Star color={COLORS.gold} size={24} fill={COLORS.gold} />
                <View style={styles.textContainer}>
                    <Text style={styles.label}>Discovery Points</Text>
                    <Text style={styles.value}>{points} Points</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: SIZES.padding,
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingTop: 60, // Account for notch
    },
    statContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textContainer: {
        marginLeft: 8,
    },
    label: {
        fontSize: 10,
        color: COLORS.textSecondary,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    value: {
        fontSize: 14,
        color: COLORS.text,
        fontWeight: 'bold',
    },
});
