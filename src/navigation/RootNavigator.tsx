import React from 'react';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { RootStackParamList, AuthStackParamList } from '../types/navigation';
import { useUserStore } from '../store/useUserStore';
import { MainTabNavigator } from './MainTabNavigator';
import {
    WelcomeScreen,
    LoginScreen,
    QuestionnaireScreen,
    PreTestScreen,
    LessonScreen,
    LessonResultScreen,
    ScenarioScreen,
    SettingsScreen
} from '../screens';
import { COLORS } from '../constants/theme';

const Stack = createStackNavigator<RootStackParamList>();
const AuthStack = createStackNavigator<AuthStackParamList>();

const AuthNavigator = () => (
    <AuthStack.Navigator
        screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: COLORS.background },
            ...TransitionPresets.SlideFromRightIOS,
        }}
    >
        <AuthStack.Screen name="Welcome" component={WelcomeScreen} />
        <AuthStack.Screen name="Login" component={LoginScreen} />
        <AuthStack.Screen name="Questionnaire" component={QuestionnaireScreen} />
        <AuthStack.Screen name="PreTest" component={PreTestScreen} />
    </AuthStack.Navigator>
);

export const RootNavigator = () => {
    const hasOnboarded = useUserStore(state => state.hasOnboarded);
    const isAuthenticated = hasOnboarded; // For MVP, onboarding completion = auth

    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                cardStyle: { backgroundColor: COLORS.background },
            }}
        >
            {!isAuthenticated ? (
                <Stack.Screen name="Auth" component={AuthNavigator} />
            ) : (
                <Stack.Screen name="Main" component={MainTabNavigator} />
            )}

            {/* Modals */}
            <Stack.Group screenOptions={{ presentation: 'modal', gestureEnabled: false }}>
                <Stack.Screen name="Lesson" component={LessonScreen} />
                <Stack.Screen name="LessonResult" component={LessonResultScreen} />
                <Stack.Screen name="Scenario" component={ScenarioScreen} />
                <Stack.Screen name="Settings" component={SettingsScreen} />
            </Stack.Group>
        </Stack.Navigator>
    );
};
