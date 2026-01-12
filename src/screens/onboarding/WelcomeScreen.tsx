import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Svg, { Path, Circle, G, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../types/navigation';
import { COLORS, SIZES } from '../../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mascot } from '../../components/Mascot';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';

type NavigationProp = StackNavigationProp<AuthStackParamList, 'Welcome'>;

const GOAL_CARDS = [
    { id: '1', title: 'Check your landmarks', icon: '🚩', color: '#DCFCE7' },
    { id: '2', title: 'Become a better boss', icon: '💼', color: '#FEF9C3' },
    { id: '3', title: 'Gems judge whendy', icon: '💎', color: '#DBEAFE' },
    { id: '4', title: 'Learn lavile ownmapy', icon: '🗺️', color: '#F3E8FF' },
];

export const WelcomeScreen = () => {
    const navigation = useNavigation<NavigationProp>();

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header Section */}
                <View style={styles.header}>
                    <Text style={styles.title}>Welcome</Text>
                    <Text style={styles.brandTitle}>to Dime</Text>
                </View>

                {/* Mascot Area */}
                <View style={styles.mascotContainer}>
                    <Mascot pose="pointing" size={180} />
                </View>

                {/* Goals Grid */}
                <View style={styles.goalsSection}>
                    <Text style={styles.sectionTitle}>Goals</Text>
                    <View style={styles.grid}>
                        {GOAL_CARDS.map((card) => (
                            <Card key={card.id} style={{ ...styles.card, backgroundColor: card.color }}>
                                <Text style={styles.cardIcon}>{card.icon}</Text>
                                <Text style={styles.cardTitle}>{card.title}</Text>
                            </Card>
                        ))}
                    </View>
                </View>
            </ScrollView>

            {/* Footer Button */}
            <View style={styles.footer}>
                <Button
                    title="Start learning"
                    onPress={() => navigation.navigate('Questionnaire')}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bgSky, // Start gradient or use sky blue
    },
    scrollContent: {
        padding: SIZES.padding,
    },
    header: {
        marginTop: 20,
        marginBottom: 20,
    },
    title: {
        fontSize: 40,
        fontWeight: '900',
        color: COLORS.text,
        fontFamily: 'System',
    },
    brandTitle: {
        fontSize: 40,
        fontWeight: '900',
        color: COLORS.primary,
        fontFamily: 'System',
    },
    mascotContainer: {
        alignItems: 'center',
        marginVertical: 20,
    },
    goalsSection: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        marginBottom: 16,
        color: COLORS.text,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 12,
    },
    card: {
        width: '47%',
        height: 120,
        justifyContent: 'center',
    },
    cardIcon: {
        fontSize: 32,
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.text,
        lineHeight: 18,
    },
    footer: {
        padding: SIZES.padding,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
});
