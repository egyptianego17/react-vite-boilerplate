import i18next from 'i18next'
import { toast } from 'sonner'

export function showSubmittedData(
  data: unknown,
  title: string = i18next.t(
    'youSubmittedTheFollowingValues',
    'You submitted the following values:'
  )
) {
  toast.message(title, {
    description: (
      // w-[340px]
      <pre className='mt-2 w-full overflow-x-auto rounded-md bg-slate-950 p-4'>
        <code className='text-white'>{JSON.stringify(data, null, 2)}</code>
      </pre>
    ),
  })
}
