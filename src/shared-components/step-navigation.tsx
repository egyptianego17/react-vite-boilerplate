import { Button } from '@/shared-components/ui/button'
import { cn } from '@/utils'
import i18next from 'i18next'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface StepNavigationProps {
  currentStep: number
  totalSteps: number
  isFirstStep: boolean
  isLastStep: boolean
  onPrevious: () => void
  onNext: () => void
  onSubmit?: () => void
  disabled?: boolean
  submitLabel?: string
  nextLabel?: string
  previousLabel?: string
}

export function StepNavigation({
  currentStep,
  totalSteps,
  isFirstStep,
  isLastStep,
  onPrevious,
  onNext,
  onSubmit,
  disabled = false,
  submitLabel = i18next.t('saveChanges', 'Save Changes'),
  nextLabel = i18next.t('continue', 'Continue'),
  previousLabel = i18next.t('back', 'Back'),
}: StepNavigationProps) {
  const { t } = useTranslation()
  const handleNext = () => {
    if (isLastStep && onSubmit) {
      onSubmit()
    } else {
      onNext()
    }
  }

  return (
    <div className='space-y-5 border-t pt-4'>
      {/* Step indicator */}
      <p className='text-muted-foreground text-center text-sm'>
        {t('step', 'Step')}{' '}
        <span className='text-foreground font-medium'>{currentStep + 1}</span>{' '}
        {t('of', 'of')}{' '}
        <span className='text-foreground font-medium'>{totalSteps}</span>
      </p>

      {/* Navigation buttons */}
      <div className='flex items-center justify-between gap-4'>
        <Button
          type='button'
          variant='outline'
          onClick={onPrevious}
          disabled={isFirstStep || disabled}
          className={cn('min-w-[100px]', isFirstStep && 'invisible')}
        >
          <ChevronLeft className='mr-2 h-4 w-4' />
          {previousLabel}
        </Button>

        <Button
          type='button'
          onClick={handleNext}
          disabled={disabled}
          className='min-w-[100px]'
        >
          {isLastStep ? submitLabel : nextLabel}
          {!isLastStep && <ChevronRight className='ml-2 h-4 w-4' />}
        </Button>
      </div>
    </div>
  )
}
