import { create } from "zustand";

export const useGlobalStore = create((set) => ({
    isSnowFallActive: false,
    setIsSnowFallActive: (newState) => set((state) => ({ 
        isSnowFallActive: newState
    }))
}))
