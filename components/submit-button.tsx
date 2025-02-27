'use client';

import { useFormStatus } from 'react-dom';

import { LoaderIcon } from '@/components/icons';

import { Button } from './ui/button';

export function SubmitButton({
  children,
  isSuccessful,
  disabled
}: {
  children: React.ReactNode;
  isSuccessful: boolean;
  disabled?:any
}) {
  const { pending } = useFormStatus();

  return (
    <Button
      type={pending ? 'button' : 'submit'}
      aria-disabled={pending || isSuccessful}
      disabled={disabled}
      className="relative dark:bg-neutral-200"
    >
      {(pending || isSuccessful) && (
        <span className="animate-spin">
          <LoaderIcon />
        </span>
      )}

      {children}

      <output aria-live="polite" className="sr-only">
        {pending || isSuccessful ? 'Loading' : 'Submit form'}
      </output>
    </Button>
  );
}
