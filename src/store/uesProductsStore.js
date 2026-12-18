import { create } from "zustand";

export const useProductsStore= create((set)=>({
    products: null,
    setProducts: (products)=> set({products}),
    count: 0,
    setProductsCount: (count) => set({ count })
}))