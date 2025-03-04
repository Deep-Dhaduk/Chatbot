'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useState } from 'react';
import { toast } from 'sonner';

import AuthHeader from '@/components/auth-header';
import { AuthForm } from '@/components/auth-form';
import { SubmitButton } from '@/components/submit-button';

import { login, type LoginActionState } from '../actions';

export default function Page() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [isSuccessful, setIsSuccessful] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const [state, formAction] = useActionState<LoginActionState, FormData>(
    login,
    {
      status: 'idle',
    },
  );

  useEffect(() => {
    if (state.status === 'failed') {
      toast.error('Email or password is incorrect');
    } else if (state.status === 'invalid_data') {
      toast.error('Email or password is incorrect');
    } else if (state.status === 'success') {
      toast.success('Logged in successfully');
      setIsSuccessful(true);
      router.refresh();
    }
  }, [state, router]);

  const handleSubmit = (formData: FormData) => {
    setEmail(formData.get('email') as string);
    formAction(formData);
  };

  return (
    <div className="flex flex-col h-dvh w-screen md:pt-0 items-center justify-center bg-background">
      <AuthHeader />
      <div className='flex-1 w-full flex items-center justify-center'>
        <div className="w-full sm:max-w-[480px] max-w-[400px] overflow-hidden rounded-xl flex flex-col gap-6 sm:py-10 sm:border border-neutral-200">
          <h3 className="sm:text-2xl text-xl leading-8 font-bold text-neutral-900 text-center">Sign in to your account</h3>
          <AuthForm action={handleSubmit} defaultEmail={email} setIsFormValid={setIsFormValid}>
            <div className='flex flex-col gap-6'>
              <div className='text-end mt-2'>
                <Link
                  href="/forgot-password"
                  className="font-bold text-neutral-900 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
              <SubmitButton isSuccessful={isSuccessful} disabled={!isFormValid}>Login</SubmitButton>
              <p className="text-center text-neutral-900">
                {"Don't have an account? "}
                <Link
                  href="/register"
                  className="font-bold text-neutral-900 hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </AuthForm>
        </div>
      </div>
    </div>
  );
}
