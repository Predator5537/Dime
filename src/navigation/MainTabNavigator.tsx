import React from 'react';
import { Platform, View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, G, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../types/navigation';
import { LearnScreen, QuestsScreen, ProfileScreen } from '../screens';
import { COLORS, SIZES } from '../constants/theme';
import { BookOpen, Map, User } from 'lucide-react-native';
import { Sidebar } from '../components/Sidebar';
import { useUserStore } from '../store/useUserStore';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabNavigator = () => {
    const { xp, streak } = useUserStore();

    // For Web, we don't use the BottomTabNavigator, but a layout with a Sidebar
    if (Platform.OS === 'web') {
        return (
            <View style={styles.webContainer}>
                <Sidebar
                    activeRoute="Learn"
                    onNavigate={() => { }}
                    streak={streak}
                    points={xp}
                />
                <View style={styles.webMainContent}>
                    <LearnScreen />
                </View>
            </View>
        );
    }

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.textSecondary,
                tabBarStyle: {
                    borderTopWidth: 1,
                    borderTopColor: COLORS.border,
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarLabelStyle: {
                    fontFamily: 'System',
                    fontSize: 12,
                    fontWeight: '600',
                },
            }}
        >
            <Tab.Screen
                name="Learn"
                component={LearnScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <BookOpen color={color} size={size} />,
                    title: 'Learn'
                }}
            />
            <Tab.Screen
                name="Quests"
                component={QuestsScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Map color={color} size={size} />,
                    title: 'Quests'
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
                    title: 'Profile'
                }}
            />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    webContainer: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: COLORS.bgSky,
    },
    webMainContent: {
        flex: 1,
    },
});
