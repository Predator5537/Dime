import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { COLORS, SIZES } from '../../constants/theme';

// --- Intro View ---
export const IntroView = ({ slide, onContinue }: { slide: any, onContinue: () => void }) => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>New Concept</Text>
                {slide.image && <Text style={{ fontSize: 60, marginBottom: 20 }}>💰</Text>}
                <Text style={styles.body}>{slide.content}</Text>
            </View>
            <TouchableOpacity style={styles.button} onPress={onContinue}>
                <Text style={styles.buttonText}>CONTINUE</Text>
            </TouchableOpacity>
        </View>
    );
};

// --- Choice View (Multiple Choice) ---
export const ChoiceView = ({ slide, onAnswer }: { slide: any, onAnswer: (isCorrect: boolean) => void }) => {
    const [selected, setSelected] = React.useState<number | null>(null);
    const [submitted, setSubmitted] = React.useState(false);

    const handleCheck = () => {
        if (selected === null) return;
        setSubmitted(true);
        // Don't call onAnswer instantly, UI should show feedback first. 
        // But for MVP, let's keep it simple: 
        onAnswer(selected === slide.correctIndex);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.question}>{slide.question}</Text>

            <View style={{ gap: 12 }}>
                {slide.options.map((opt: string, idx: number) => {
                    const isSelected = selected === idx;
                    return (
                        <TouchableOpacity
                            key={idx}
                            style={[
                                styles.optionCard,
                                isSelected && styles.optionSelected
                            ]}
                            onPress={() => !submitted && setSelected(idx)}
                            disabled={submitted}
                        >
                            <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{opt}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            <TouchableOpacity
                style={[styles.button, !selected && styles.buttonDisabled]}
                onPress={handleCheck}
                disabled={!selected || submitted}
            >
                <Text style={styles.buttonText}>CHECK</Text>
            </TouchableOpacity>
        </View>
    );
};

// --- True/False View ---
export const TrueFalseView = ({ slide, onAnswer }: { slide: any, onAnswer: (isCorrect: boolean) => void }) => {
    const handleSelect = (val: boolean) => {
        onAnswer(val === slide.isTrue);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.question}>{slide.statement}</Text>
            <View style={{ gap: 16 }}>
                <TouchableOpacity style={styles.optionCard} onPress={() => handleSelect(true)}>
                    <Text style={styles.optionText}>TRUE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionCard} onPress={() => handleSelect(false)}>
                    <Text style={styles.optionText}>FALSE</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SIZES.padding,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: SIZES.h3,
        color: COLORS.textSecondary,
        marginBottom: 16,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    body: {
        fontSize: SIZES.h2,
        textAlign: 'center',
        color: COLORS.text,
    },
    question: {
        fontSize: SIZES.h2,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 32,
    },
    optionCard: {
        padding: 16,
        borderWidth: 2,
        borderColor: COLORS.border,
        borderRadius: SIZES.radius,
        backgroundColor: COLORS.surface,
    },
    optionSelected: {
        borderColor: COLORS.primary,
        backgroundColor: '#E8F5E9',
    },
    optionText: {
        fontSize: SIZES.body,
        color: COLORS.text,
    },
    optionTextSelected: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: COLORS.primary,
        height: 50,
        borderRadius: SIZES.radius,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 'auto', // Push to bottom
    },
    buttonDisabled: {
        backgroundColor: COLORS.border,
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: 1,
    }
});
