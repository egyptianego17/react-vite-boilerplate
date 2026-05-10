import { useState, useCallback, type ReactNode } from 'react'

export interface Step {
  id: string
  title: string
  description?: string
  content: ReactNode
  validate?: () => Promise<boolean>
}

interface MultiStepFormWrapperProps {
  steps: Step[]
  currentStep: number
  onStepChange: (step: number) => void
  children: (props: {
    currentStep: number
    totalSteps: number
    isFirstStep: boolean
    isLastStep: boolean
    goToNext: () => void
    goToPrevious: () => void
    goToStep: (step: number) => void
    canGoNext: boolean
  }) => ReactNode
}

export function MultiStepFormWrapper({
  steps,
  currentStep,
  onStepChange,
  children,
}: MultiStepFormWrapperProps) {
  const [validatingStep, setValidatingStep] = useState(false)

  const totalSteps = steps.length
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === totalSteps - 1

  const goToNext = useCallback(async () => {
    if (isLastStep) return

    const currentStepConfig = steps[currentStep]

    if (currentStepConfig.validate) {
      setValidatingStep(true)
      try {
        const isValid = await currentStepConfig.validate()
        if (!isValid) {
          setValidatingStep(false)
          return
        }
      } catch {
        setValidatingStep(false)
        return
      }
      setValidatingStep(false)
    }

    onStepChange(currentStep + 1)
  }, [currentStep, isLastStep, steps, onStepChange])

  const goToPrevious = useCallback(() => {
    if (!isFirstStep) {
      onStepChange(currentStep - 1)
    }
  }, [currentStep, isFirstStep, onStepChange])

  const goToStep = useCallback(
    (step: number) => {
      if (step >= 0 && step < totalSteps) {
        onStepChange(step)
      }
    },
    [totalSteps, onStepChange]
  )

  return (
    <>
      {children({
        currentStep,
        totalSteps,
        isFirstStep,
        isLastStep,
        goToNext,
        goToPrevious,
        goToStep,
        canGoNext: !validatingStep,
      })}
    </>
  )
}
