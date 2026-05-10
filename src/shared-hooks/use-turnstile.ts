import { useRef } from 'react'
import type { TurnstileInstance } from '@marsidev/react-turnstile'

export function useTurnstile() {
  const turnstileRef = useRef<TurnstileInstance>(null)

  const resetTurnstile = () => {
    if (turnstileRef.current) {
      turnstileRef.current.reset()
    }
  }

  const getTurnstileResponse = () => {
    if (turnstileRef.current) {
      return turnstileRef.current.getResponse()
    }
    return undefined
  }

  const isExpired = () => {
    if (turnstileRef.current) {
      return turnstileRef.current.isExpired()
    }
    return false
  }

  return {
    turnstileRef,
    resetTurnstile,
    getTurnstileResponse,
    isExpired,
  }
}
