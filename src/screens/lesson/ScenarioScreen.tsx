import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, Alert } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigation';
import { COLORS, SIZES } from '../../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserStore } from '../../store/useUserStore';
import { X, Heart } from 'lucide-react-native';

type ScenarioRouteProp = RouteProp<RootStackParamList, 'Scenario'>;

// Mock Data for "The Coffee Dilemma"
const SCENARIO_DATA = {
    id: 'quest_1',
    title: 'The Coffee Dilemma',
    initialState: {
        budget: 100, // Monthly coffee budget
        morale: 50,
        energy: 50
    },
    nodes: {
        'start': {
            text: "It's Monday morning. You are tired. Do you buy a $5 latte on the way to work?",
            choices: [
                { text: "Buy the coffee ($5)", nextNode: 'buy_coffee', impact: { budget: -5, morale: +5, energy: +10 } },
                { text: "Make coffee at home ($0.50)", nextNode: 'home_coffee', impact: { budget: -0.5, morale: +2, energy: +8 } },
                { text: "Skip coffee (Free)", nextNode: 'no_coffee', impact: { budget: 0, morale: -5, energy: -10 } }
            ]
        },
        'buy_coffee': {
            text: "Delicious! But that's $5 down. At lunch, your coworkers are going to a sit-down place ($15).",
            choices: [
                { text: "Join them ($15)", nextNode: 'lunch_out', impact: { budget: -15, morale: +10 } },
                { text: "Bring leftovers ($0)", nextNode: 'lunch_in', impact: { budget: 0, morale: -2 } }
            ]
        },
        'home_coffee': {
            text: "Not bad, and you saved money. At lunch, your coworkers are going to a sit-down place ($15).",
            choices: [
                { text: "Join them ($15)", nextNode: 'lunch_out', impact: { budget: -15, morale: +10 } },
                { text: "Bring leftovers ($0)", nextNode: 'lunch_in', impact: { budget: 0, morale: -2 } }
            ]
        },
        'no_coffee': {
            text: "You are grumpy. At lunch, your coworkers are going to a sit-down place ($15).",
            choices: [
                { text: "Join them ($15)", nextNode: 'lunch_out', impact: { budget: -15, morale: +10 } },
                { text: "Bring leftovers ($0)", nextNode: 'lunch_in', impact: { budget: 0, morale: -2 } }
            ]
        },
        'lunch_out': {
            text: "Fun lunch, but pricey. End of day approach. Do you order takeout ($20) or cook ($5)?",
            choices: [
                { text: "Order Takeout ($20)", nextNode: 'end_takeout', impact: { budget: -20, morale: +5 } },
                { text: "Cook ($5)", nextNode: 'end_cook', impact: { budget: -5, morale: +0 } }
            ]
        },
        'lunch_in': {
            text: "Smart choice. End of day approach. Do you order takeout ($20) or cook ($5)?",
            choices: [
                { text: "Order Takeout ($20)", nextNode: 'end_takeout', impact: { budget: -20, morale: +5 } },
                { text: "Cook ($5)", nextNode: 'end_cook', impact: { budget: -5, morale: +0 } }
            ]
        },
        'end_takeout': { text: "You survived the day!", end: true },
        'end_cook': { text: "You survived the day!", end: true }
    }
};

export const ScenarioScreen = () => {
    const route = useRoute<ScenarioRouteProp>();
    const navigation = useNavigation<any>();
    const { addXp } = useUserStore();

    // State
    const [currentNodeId, setCurrentNodeId] = useState('start');
    const [stats, setStats] = useState(SCENARIO_DATA.initialState);
    const [history, setHistory] = useState<any[]>([]);

    const currentNode = (SCENARIO_DATA.nodes as any)[currentNodeId];

    const handleChoice = (choice: any) => {
        // Apply impact
        if (choice.impact) {
            setStats(prev => ({
                budget: prev.budget + (choice.impact.budget || 0),
                morale: prev.morale + (choice.impact.morale || 0),
                energy: prev.energy + (choice.impact.energy || 0),
            }));
        }

        // Move to next
        if (choice.nextNode) {
            setCurrentNodeId(choice.nextNode);
        }
    };

    const handleFinish = () => {
        addXp(20);
        Alert.alert("Quest Complete", `Remaining Budget: $${stats.budget.toFixed(2)}`, [
            { text: "Awesome", onPress: () => navigation.goBack() }
        ]);
    };

    const isEnd = !!currentNode.end;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X color={COLORS.textSecondary} size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{SCENARIO_DATA.title}</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Stats Bar */}
            <View style={styles.statsBar}>
                <View style={styles.stat}>
                    <Text style={styles.statLabel}>Budget</Text>
                    <Text style={styles.statValue}>${stats.budget.toFixed(2)}</Text>
                </View>
                <View style={styles.stat}>
                    <Text style={styles.statLabel}>Morale</Text>
                    <Text style={styles.statValue}>{stats.morale}%</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.nodeText}>{currentNode.text}</Text>

                <View style={styles.choices}>
                    {!isEnd ? currentNode.choices.map((choice: any, idx: number) => (
                        <TouchableOpacity
                            key={idx}
                            style={styles.choiceCard}
                            onPress={() => handleChoice(choice)}
                        >
                            <Text style={styles.choiceText}>{choice.text}</Text>
                        </TouchableOpacity>
                    )) : (
                        <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
                            <Text style={styles.finishText}>FINISH QUEST</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SIZES.padding,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    headerTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
    },
    statsBar: {
        flexDirection: 'row',
        padding: 16,
        backgroundColor: COLORS.surface,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    stat: {
        marginRight: 24,
    },
    statLabel: {
        fontSize: 10,
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    content: {
        padding: SIZES.padding,
        paddingBottom: 40,
    },
    nodeText: {
        fontSize: SIZES.h2,
        color: COLORS.text,
        marginBottom: 32,
        lineHeight: 28,
    },
    choices: {
        gap: 16,
    },
    choiceCard: {
        backgroundColor: COLORS.surface,
        padding: 20,
        borderRadius: SIZES.radius,
        borderWidth: 2,
        borderColor: COLORS.border,
    },
    choiceText: {
        fontSize: SIZES.body,
        fontWeight: '600',
        color: COLORS.text,
    },
    finishButton: {
        backgroundColor: COLORS.success,
        padding: 20,
        borderRadius: SIZES.radius,
        alignItems: 'center',
    },
    finishText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    }
});
