"use client";
import React, { useState } from 'react';
import AuthHeader from '@/components/auth-header';
import ForgotPassword from "@/components/forgot-password";
import EmailSentMessage from '@/components/otp-verification';

export default function Page() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState("");
  return (
    <div className="flex flex-col h-dvh w-screen md:pt-0 items-center justify-center bg-background">
      <AuthHeader />
      <div className='flex-1 w-full flex items-center justify-center'>
        {step === 1 && <ForgotPassword setStep={setStep} setEmail={setEmail} email={email} />}
        {step === 2 && <EmailSentMessage email={email} />}
      </div>
    </div>
  );
};