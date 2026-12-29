import { useEffect, useRef } from 'react'
import { useProductsStore } from '@/store/uesProductsStore'
import { useFilterSotre } from '@/store/useFilterStore'

export default function useFilters() {
  const filters = useFilterSotre(state => state.filters)
  const currentPage = useFilterSotre(state => state.currentPage)
  const setProducts = useProductsStore(state => state.setProducts)
  const setProductsCount = useProductsStore(state => state.setProductsCount)
  const isFirstRender = useRef(true)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    let cancelled = false
    const fetchData = async () => {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...filters, currentPage })
      })
      if (cancelled) return
      const filteredProducts = await res.json()
      setProducts(filteredProducts.filteredProductsItems)
      setProductsCount(filteredProducts.filteredProductsCount)
    }
    fetchData()
    return () => { cancelled = true }
  }, [filters, currentPage])
}