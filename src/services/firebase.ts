// This is a placeholder for the actual Firebase SDK integration.
// For the MVP without a real backend project set up yet, we will mock these calls.

export const auth = {
    currentUser: null,
    onAuthStateChanged: (callback: (user: any) => void) => {
        // Mock user for dev
        setTimeout(() => {
            // callback({ uid: 'test-user', email: 'test@example.com' }); // Auto-login for testing
            callback(null); // Start logged out
        }, 1000);
        return () => { }; // Unsubscribe
    },
    signInAnonymously: async () => {
        return { user: { uid: 'anon-user' } };
    }
};

export const db = {
    collection: (name: string) => ({
        doc: (id: string) => ({
            set: async (data: any) => console.log('Mock Firestore Write:', name, id, data),
            get: async () => ({ exists: true, data: () => ({}) }),
            update: async (data: any) => console.log('Mock Firestore Update:', name, id, data),
        })
    })
};
