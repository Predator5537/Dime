import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, Modal, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigation';
import { CurriculumService } from '../../services/curriculum';
import { IntroView, ChoiceView, TrueFalseView } from './LessonViews';
import { COLORS, SIZES } from '../../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X } from 'lucide-react-native';
import { Mascot } from '../../components/Mascot';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';

type LessonRouteProp = RouteProp<RootStackParamList, 'Lesson'>;

export const LessonScreen = () => {
    const route = useRoute<LessonRouteProp>();
    const navigation = useNavigation<any>(); // Cast to any to access replace
    const { lessonId } = route.params;

    const [lessonData, setLessonData] = useState<any>(null);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [xpEarned, setXpEarned] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);

    // Feedback Modal State
    const [showFeedback, setShowFeedback] = useState(false);
    const [isLastAnswerCorrect, setIsLastAnswerCorrect] = useState(false);
    const [feedbackText, setFeedbackText] = useState('');

    useEffect(() => {
        const data = CurriculumService.getLessonContent(lessonId);
        if (data) {
            setLessonData(data);
        } else {
            Alert.alert("Error", "Lesson content not found");
            navigation.goBack();
        }
    }, [lessonId]);

    if (!lessonData) return <View style={styles.loading}><Text>Loading...</Text></View>;

    const currentSlide = lessonData.screens[currentSlideIndex];
    const totalSlides = lessonData.screens.length;
    const progress = (currentSlideIndex / totalSlides) * 100;

    const handleNext = () => {
        setShowFeedback(false);
        if (currentSlideIndex < totalSlides - 1) {
            setCurrentSlideIndex(currentSlideIndex + 1);
        } else {
            // Lesson Complete
            navigation.replace('LessonResult', {
                lessonId,
                xpEarned: 10 + xpEarned, // Base 10 + bonus
                correctCount,
                totalQuestions: lessonData.screens.filter((s: any) => s.type !== 'intro').length
            });
        }
    };

    const handleAnswer = (isCorrect: boolean) => {
        setIsLastAnswerCorrect(isCorrect);
        setFeedbackText(
            isCorrect
                ? "Excellent!"
                : currentSlide.explanation || "Not quite right."
        );

        if (isCorrect) {
            setXpEarned(xpEarned + 5);
            setCorrectCount(correctCount + 1);
        }

        setShowFeedback(true);
    };

    const renderCurrentSlide = () => {
        switch (currentSlide.type) {
            case 'intro':
                return <IntroView slide={currentSlide} onContinue={handleNext} />;
            case 'choice':
                return <ChoiceView slide={currentSlide} onAnswer={handleAnswer} />;
            case 'true_false':
                return <TrueFalseView slide={currentSlide} onAnswer={handleAnswer} />;
            case 'drag_order':
                // Placeholder: skip drag order for MVP speed if complex, or just show text
                return (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <Text>Drag & Drop Puzzle Placeholder</Text>
                        <TouchableOpacity onPress={() => handleAnswer(true)} style={{ padding: 20, backgroundColor: COLORS.primary, marginTop: 20 }}>
                            <Text style={{ color: '#fff' }}>Simulate Correct</Text>
                        </TouchableOpacity>
                    </View>
                );
            default:
                return <Text>Unknown Slide Type</Text>;
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X color={COLORS.textSecondary} size={24} />
                </TouchableOpacity>
                <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
                </View>
            </View>

            {renderCurrentSlide()}

            <Modal visible={showFeedback} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={[
                        styles.feedbackSheet,
                        { backgroundColor: isLastAnswerCorrect ? '#DCFCE7' : '#FEE2E2' }
                    ]}>
                        <View style={styles.feedbackHeader}>
                            <Text style={[
                                styles.feedbackTitle,
                                { color: isLastAnswerCorrect ? COLORS.success : COLORS.error }
                            ]}>
                                {isLastAnswerCorrect ? 'Correct!' : 'Incorrect'}
                            </Text>
                            <Mascot
                                pose={isLastAnswerCorrect ? 'success' : 'pointing'}
                                size={80}
                            />
                        </View>

                        <Text style={styles.feedbackBody}>{feedbackText}</Text>

                        <Button
                            title="CONTINUE"
                            onPress={handleNext}
                            style={{ backgroundColor: isLastAnswerCorrect ? COLORS.success : COLORS.error }}
                        />
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    loading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SIZES.padding,
        gap: 16,
        paddingTop: 60,
    },
    progressBarBg: {
        flex: 1,
        height: 16,
        backgroundColor: COLORS.border,
        borderRadius: 8,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 8,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    feedbackSheet: {
        padding: SIZES.padding,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        minHeight: 250,
        paddingBottom: 40,
    },
    feedbackHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    feedbackTitle: {
        fontSize: 32,
        fontWeight: '900',
    },
    feedbackBody: {
        fontSize: 18,
        color: COLORS.text,
        marginBottom: 32,
        fontWeight: '600',
    },
});
