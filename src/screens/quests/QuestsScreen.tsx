import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../../constants/theme';
import { useNavigation } from '@react-navigation/native';
import { MapPin } from 'lucide-react-native';

const QUESTS = [
    {
        id: 'quest_1',
        title: 'The Coffee Dilemma',
        desc: 'Can you afford that daily latte? Make decisions to see if you can save $100 this month.',
        icon: '☕',
        locked: false
    },
    {
        id: 'quest_2',
        title: 'Emergency Fund',
        desc: 'Oh no! Your car broke down. Navigate this crisis without going into debt.',
        icon: '🚗',
        locked: true
    }
];

export const QuestsScreen = () => {
    const navigation = useNavigation<any>();

    const handlePress = (quest: any) => {
        if (quest.locked) return;
        navigation.navigate('Scenario', { scenarioId: quest.id });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Real-World Quests</Text>
            </View>

            <FlatList
                data={QUESTS}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[styles.card, item.locked && styles.cardLocked]}
                        onPress={() => handlePress(item)}
                        disabled={item.locked}
                    >
                        <View style={styles.iconContainer}>
                            <Text style={{ fontSize: 32 }}>{item.icon}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.desc}>{item.desc}</Text>
                        </View>
                        {item.locked && <Text style={{ fontSize: 20 }}>🔒</Text>}
                    </TouchableOpacity>
                )}
            />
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
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    headerTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    list: {
        padding: SIZES.padding,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radius,
        padding: 16,
        marginBottom: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.primary, // Featured feel
        gap: 16,
    },
    cardLocked: {
        borderColor: COLORS.border,
        opacity: 0.6,
    },
    iconContainer: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 25,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 4,
    },
    desc: {
        fontSize: SIZES.body,
        color: COLORS.textSecondary,
    }
});
