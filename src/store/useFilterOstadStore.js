import { create } from "zustand";

export const useFilterOstadStore = create((set) => ({
    order: '',
    degrees: [],
    category: '',
    currentPage: 1,
    setOrder: (order) => set({ order, currentPage: 1 }),
    setCategory: (category) => set({ category, currentPage: 1 }),
    setDegrees: (newDegree) => set((state) => ({
        degrees: state.degrees.includes(newDegree) ? state.degrees.filter(degree => degree != newDegree) : [...state.degrees, newDegree], currentPage: 1
    })),

    setCurrentPage: (page) => set({ currentPage: page }),
    clearFilters: () => set({
        order: '',
        degrees: [],
        category: '',
        currentPage: 1,
    }),
}))
