import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
    Auth: undefined;
    Main: NavigatorScreenParams<MainTabParamList>;
    Lesson: { lessonId: string };
    LessonResult: { lessonId: string; xpEarned: number; correctCount: number; totalQuestions: number };
    Scenario: { scenarioId: string };
    Settings: undefined;
};

export type MainTabParamList = {
    Learn: undefined;
    Quests: undefined;
    Profile: undefined;
};

export type AuthStackParamList = {
    Welcome: undefined;
    Login: undefined;
    Questionnaire: undefined; // Age, Money Goal
    PreTest: undefined;
};
