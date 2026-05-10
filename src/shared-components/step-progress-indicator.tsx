import { cn } from '@/utils'
import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface Step {
  id: string
  title: string
  description?: string
}

interface StepProgressIndicatorProps {
  steps: Step[]
  currentStep: number
  onStepClick?: (step: number) => void
  allowNavigation?: boolean
}

export function StepProgressIndicator({
  steps,
  currentStep,
  onStepClick,
  allowNavigation = false,
}: StepProgressIndicatorProps) {
  const { t } = useTranslation()
  if (steps.length <= 1) return null

  const handleStepClick = (index: number) => {
    if (allowNavigation) {
      onStepClick?.(index)
    }
  }

  return (
    <div className='mb-6'>
      <div className='sm:hidden'>
        <div className='flex items-center justify-center gap-2'>
          {steps.map((step, index) => (
            <button
              key={step.id}
              type='button'
              onClick={() => handleStepClick(index)}
              disabled={!allowNavigation}
              className={cn(
                'h-2.5 w-2.5 rounded-full transition-all',
                index === currentStep && 'bg-primary w-6',
                index < currentStep && 'bg-primary/60',
                index > currentStep && 'bg-muted',
                allowNavigation && 'cursor-pointer hover:scale-110'
              )}
              aria-label={t(
                'goToStepValTitle',
                'Go to step {{val}}: {{title}}',
                { val: index + 1, title: step.title }
              )}
            />
          ))}
        </div>
      </div>

      <div className='hidden sm:block'>
        <div className='flex items-center justify-between'>
          {steps.map((step, index) => {
            const isActive = index === currentStep
            const isCompleted = index < currentStep
            const isClickable = allowNavigation && (isCompleted || isActive)

            return (
              <div key={step.id} className='flex flex-1 items-center'>
                <div className='flex flex-col items-center'>
                  <button
                    type='button'
                    onClick={() => isClickable && onStepClick?.(index)}
                    disabled={!isClickable}
                    className={cn(
                      'relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all',
                      isActive &&
                        'border-primary bg-primary text-primary-foreground shadow-sm',
                      isCompleted &&
                        'border-primary bg-primary text-primary-foreground',
                      !isActive &&
                        !isCompleted &&
                        'border-muted bg-background text-muted-foreground',
                      isClickable && 'cursor-pointer hover:scale-105'
                    )}
                    aria-label={t('valTitle', '{{val}}: {{title}}', {
                      val: isActive
                        ? 'Current step'
                        : isCompleted
                          ? 'Completed step'
                          : 'Upcoming step',
                      title: step.title,
                    })}
                  >
                    {isCompleted ? (
                      <Check className='h-5 w-5' />
                    ) : (
                      <span className='text-sm font-semibold'>{index + 1}</span>
                    )}
                  </button>

                  <div className='mt-2 text-center'>
                    <p
                      className={cn(
                        'text-xs font-medium',
                        isActive && 'text-foreground',
                        !isActive && 'text-muted-foreground'
                      )}
                    >
                      {step.title}
                    </p>
                    {step.description && (
                      <p className='text-muted-foreground mt-0.5 text-xs'>
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'mx-2 h-0.5 flex-1 transition-colors',
                      index < currentStep ? 'bg-primary' : 'bg-muted'
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
