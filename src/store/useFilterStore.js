import { create } from "zustand";

export const useFilterSotre = create((set) => ({
    filters: {},
    currentPage: 1,
    setFilters: (newFilters) => set((state) => ({
        filters: { ...state.filters, ...newFilters },
        currentPage: 1,
    })),
    setCurrentPage: (page) => set({ currentPage: page }),
    clearFilters: () => set({ filters: {}, currentPage: 1 }),
}))