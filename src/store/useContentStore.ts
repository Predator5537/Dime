import { create } from 'zustand';

interface ContentState {
    currentTrackId: string;
    selectedSkillId: string | null;
    // Actions
    setTrack: (trackId: string) => void;
    selectSkill: (skillId: string | null) => void;
}

export const useContentStore = create<ContentState>((set) => ({
    currentTrackId: 'track_foundations',
    selectedSkillId: null,
    setTrack: (trackId) => set({ currentTrackId: trackId }),
    selectSkill: (skillId) => set({ selectedSkillId: skillId }),
}));
