import { useFilterOstadStore } from "@/store/useFilterOstadStore";
import { useOstadsStore } from "@/store/useOstadsStore";
import { useEffect, useRef } from "react";

export default function useOstadsFilters(props) {
  const order = useFilterOstadStore(state => state.order)
  const degrees = useFilterOstadStore(state => state.degrees)
  const category = useFilterOstadStore(state => state.category)
  const currentPage = useFilterOstadStore(state => state.currentPage)
  const setOstads = useOstadsStore(state => state.setOstads)
  const setOstadsCount = useOstadsStore(state => state.setOstadsCount)
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    let cancelled = false
    const fetchData = async () => {
      const res = await fetch('/api/ostads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order, degrees, category, currentPage })
      })
      if (cancelled) return
      const filteredOstads = await res.json()
      setOstads(filteredOstads.filteredOstadItems)
      setOstadsCount(filteredOstads.filteredOstadsCount)
    }
    fetchData()
    return () => { cancelled = true }
  }, [order, degrees, category, currentPage])
}