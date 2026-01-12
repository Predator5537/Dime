import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CreatePlaceholder = (name: string) => {
    return () => (
        <View style={styles.container} >
            <Text style={styles.text}> {name} Screen </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});

// Real screens
export { WelcomeScreen } from './onboarding/WelcomeScreen';
export { QuestionnaireScreen } from './onboarding/QuestionnaireScreen';
export { PreTestScreen } from './onboarding/PreTestScreen';
export { LearnScreen } from './learn/LearnScreen';
export { LessonScreen } from './lesson/LessonScreen';
export { LessonResultScreen } from './lesson/LessonResultScreen';
export { ScenarioScreen } from './lesson/ScenarioScreen';
export { ProfileScreen } from './profile/ProfileScreen';
export { QuestsScreen } from './quests/QuestsScreen';

// Placeholders
export const LoginScreen = CreatePlaceholder('Login');
export const SettingsScreen = CreatePlaceholder('Settings');
