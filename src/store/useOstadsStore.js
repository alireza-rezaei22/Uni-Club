import { create } from "zustand";

export const useOstadsStore= create((set)=>({
    ostads: null,
    setOstads: (ostads)=> set({ostads}),
    count: 0,
    setOstadsCount: (count) => set({ count })
}))