import { useRef, useEffect, useCallback } from 'react'

interface UseInfiniteScrollOptions {
  hasNextPage: boolean
  isFetchingNextPage: boolean
  fetchNextPage: () => void
  rootSelector: string
  threshold?: number
}

export function useInfiniteScroll({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
  rootSelector,
  threshold = 0.1,
}: UseInfiniteScrollOptions) {
  const scrollStateRef = useRef({
    hasNextPage: false,
    isFetchingNextPage: false,
    fetchNextPage,
  })
  useEffect(() => {
    scrollStateRef.current = {
      hasNextPage: !!hasNextPage,
      isFetchingNextPage,
      fetchNextPage,
    }
  })

  const sentinelRef = useCallback(
    (node: HTMLElement | null) => {
      if (!node) return
      const scrollContainer = node.closest(rootSelector)
      const observer = new IntersectionObserver(
        (entries) => {
          const s = scrollStateRef.current
          if (
            entries[0].isIntersecting &&
            s.hasNextPage &&
            !s.isFetchingNextPage
          ) {
            s.fetchNextPage()
          }
        },
        { root: scrollContainer, threshold }
      )
      observer.observe(node)
      return () => observer.disconnect()
    },
    [rootSelector, threshold]
  )

  return sentinelRef
}
