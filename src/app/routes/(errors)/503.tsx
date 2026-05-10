import { createFileRoute } from '@tanstack/react-router'
import { MaintenanceError } from '@/shared-components/errors/maintenance-error'

export const Route = createFileRoute('/(errors)/503')({
  component: MaintenanceError,
})
