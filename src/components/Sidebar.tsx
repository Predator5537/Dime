import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { Home, Compass, User, Settings, Flame, Star } from 'lucide-react-native';
import { Mascot } from './Mascot';

interface SidebarProps {
    activeRoute: string;
    onNavigate: (route: string) => void;
    streak: number;
    points: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeRoute, onNavigate, streak, points }) => {
    const navItems = [
        { name: 'Home', icon: Home, route: 'Learn' },
        { name: 'Quests', icon: Compass, route: 'Quests' },
        { name: 'Profile', icon: User, route: 'Profile' },
        { name: 'Settings', icon: Settings, route: 'Settings' },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Mascot size={60} />
                <Text style={styles.logoText}>Dime</Text>
            </View>

            <View style={styles.navSection}>
                {navItems.map((item) => {
                    const isActive = activeRoute === item.route;
                    const Icon = item.icon;

                    return (
                        <TouchableOpacity
                            key={item.name}
                            style={[styles.navItem, isActive && styles.navItemActive]}
                            onPress={() => onNavigate(item.route)}
                        >
                            <Icon
                                color={isActive ? COLORS.primary : COLORS.textSecondary}
                                size={24}
                                strokeWidth={isActive ? 3 : 2}
                            />
                            <Text style={[styles.navText, isActive && styles.navTextActive]}>
                                {item.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            <View style={styles.footer}>
                <View style={styles.statRow}>
                    <Flame color={COLORS.error} size={20} fill={COLORS.error} />
                    <Text style={styles.statValue}>{streak} Day Streak</Text>
                </View>
                <View style={styles.statRow}>
                    <Star color={COLORS.gold} size={20} fill={COLORS.gold} />
                    <Text style={styles.statValue}>{points} Points</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 280,
        height: '100%',
        backgroundColor: COLORS.surface,
        borderRightWidth: 1,
        borderRightColor: COLORS.border,
        padding: 24,
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 40,
    },
    logoText: {
        fontSize: 32,
        fontWeight: '900',
        color: COLORS.text,
    },
    navSection: {
        flex: 1,
        gap: 8,
    },
    navItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        gap: 16,
    },
    navItemActive: {
        backgroundColor: '#DCFCE7', // Light green background for active item
        borderWidth: 2,
        borderColor: COLORS.primary,
    },
    navText: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textSecondary,
    },
    navTextActive: {
        color: COLORS.primary,
    },
    footer: {
        paddingTop: 24,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        gap: 12,
    },
    statRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
    },
});
