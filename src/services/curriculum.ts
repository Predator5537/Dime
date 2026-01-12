import curriculumData from '../../assets/data/curriculum.json';

export interface LessonMeta {
    id: string;
    title: string;
    xpReward: number;
}

export interface Skill {
    id: string;
    title: string;
    icon: string; // lucide icon name
    description: string;
    totalLessons: number;
    lessons: LessonMeta[];
}

export interface Track {
    id: string;
    title: string;
    summary: string;
    skills: Skill[];
}

export const CurriculumService = {
    getAllTracks: (): Track[] => {
        return curriculumData.tracks;
    },

    getTrackById: (trackId: string): Track | undefined => {
        return curriculumData.tracks.find(t => t.id === trackId);
    },

    getSkillById: (skillId: string): Skill | undefined => {
        for (const track of curriculumData.tracks) {
            const skill = track.skills.find(s => s.id === skillId);
            if (skill) return skill;
        }
        return undefined;
    },

    // In a real app we would load the specific lesson content JSON here
    // For now, we returns metadata
    getLessonMeta: (lessonId: string): LessonMeta | undefined => {
        for (const track of curriculumData.tracks) {
            for (const skill of track.skills) {
                const lesson = skill.lessons.find(l => l.id === lessonId);
                if (lesson) return lesson;
            }
        }
        return undefined;
    },

    getLessonContent: (lessonId: string): any => {
        // Static mapping for RN packager
        const lessonMap: Record<string, any> = {
            'lesson_101': require('../../assets/data/lessons/lesson_101.json'),
            'lesson_102': require('../../assets/data/lessons/lesson_102.json'),
            'lesson_103': require('../../assets/data/lessons/lesson_103.json'),
        };
        return lessonMap[lessonId] || null;
    }
};
