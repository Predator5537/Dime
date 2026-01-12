import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import { COLORS, SIZES } from '../../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CurriculumService } from '../../services/curriculum';
import { useUserStore } from '../../store/useUserStore';
import { useContentStore } from '../../store/useContentStore';
import { SkillPathMap } from '../../components/SkillPathMap';
import { GamificationHeader } from '../../components/GamificationHeader';
import { Card } from '../../components/Card';

type NavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

export const LearnScreen = () => {
    const { xp, streak } = useUserStore();

    return (
        <SafeAreaView style={styles.container}>
            <GamificationHeader streak={streak} points={xp} />

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Current Course Card */}
                <Card style={styles.courseCard}>
                    <View style={styles.courseHeader}>
                        <View style={styles.courseText}>
                            <Text style={styles.courseTitle}>Saving & Goals</Text>
                            <Text style={styles.courseSubtitle}>Daily Trailblaze</Text>
                        </View>
                        <View style={styles.progressContainer}>
                            <View style={styles.progressBarBg}>
                                <View style={[styles.progressBarFill, { width: '40%' }]} />
                            </View>
                            <Text style={styles.progressText}>40%</Text>
                        </View>
                    </View>
                </Card>

                <Text style={styles.pathLabel}>Skill path</Text>

                <View style={styles.mapContainer}>
                    <SkillPathMap />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bgSky,
    },
    scrollContent: {
        flexGrow: 1,
    },
    courseCard: {
        margin: SIZES.padding,
        marginTop: 10,
    },
    courseHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    courseText: {
        flex: 1,
    },
    courseTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    courseSubtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    progressBarBg: {
        width: 100,
        height: 12,
        backgroundColor: '#F1F5F9',
        borderRadius: 6,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: COLORS.gold,
        borderRadius: 6,
    },
    progressText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    pathLabel: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginLeft: SIZES.padding,
        marginVertical: 16,
    },
    mapContainer: {
        height: 600, // Fixed height for the Map area
    },
});
