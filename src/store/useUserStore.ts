import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';

interface UserState {
    xp: number;
    streak: number;
    level: number;
    completedLessons: string[]; // List of lesson IDs
    unlockedSkills: string[]; // List of skill IDs
    hasOnboarded: boolean;
    // Actions
    addXp: (amount: number) => void;
    completeLesson: (lessonId: string) => void;
    completeOnboarding: () => void;
    resetProgress: () => void;
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            xp: 0,
            streak: 1, // Start with 1 day streak for new users!
            level: 1,
            completedLessons: [],
            unlockedSkills: ['skill_basics'], // First skill unlocked by default
            hasOnboarded: false,

            addXp: (amount) => set((state) => ({ xp: state.xp + amount })),

            completeLesson: (lessonId) => set((state) => {
                if (state.completedLessons.includes(lessonId)) return state;
                return {
                    completedLessons: [...state.completedLessons, lessonId],
                    // Simple logic: if you complete a lesson, you get XP (handled by caller usually, but maybe here too?)
                    // For now, simpler is better.
                };
            }),

            completeOnboarding: () => set({ hasOnboarded: true }),

            resetProgress: () => set({ xp: 0, streak: 0, completedLessons: [], unlockedSkills: ['skill_basics'], hasOnboarded: false }),
        }),
        {
            name: 'dime-user-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
