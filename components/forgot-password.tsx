"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Form from 'next/form';
import { toast } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { SubmitButton } from './submit-button';

interface ForgotPasswordProps {
    setStep: React.Dispatch<React.SetStateAction<number>>;
    setEmail: React.Dispatch<React.SetStateAction<string>>;
    email: string;
}

const ForgotPassword = ({ setStep,setEmail,email }: ForgotPasswordProps) => {
    const handleSubmit = async () => {
        try {
            const response = await fetch(`/api/auth/forgot-password`, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.toLowerCase() }),
            });

            const data = await response.json();

            if (response.ok && data.status === "success") {
                setStep(2);
            } else {
                toast.error(data.message || "Something went wrong. Please try again.");
            }
        } catch (error) {
            alert("Network error. Please try again.");
        }
    };
    return (
        <AnimatePresence mode="wait">
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-full sm:max-w-[480px] max-w-[400px] overflow-hidden rounded-xl sm:py-10 sm:border border-neutral-200">
                    <h3 className="sm:text-2xl text-xl leading-8 font-bold text-neutral-900 text-center mb-1">Forgot Password</h3>
                    <p className='sm:px-10 px-4 text-center text-neutral-600'>Enter the email and instructions will be sent to you! </p>
                    <Form action={handleSubmit} className="flex flex-col gap-6 sm:px-10 px-4 mt-6">
                        <div className="flex flex-col gap-2">
                            <Label
                                htmlFor="email"
                                className="text-neutral-600 font-medium leading-[19px]"
                            >
                                Email
                            </Label>
                            <Input
                                id="email"
                                name="email"
                                className="text-sm h-9 border-neutral-200 rounded-lg text-neutral-900 placeholder:text-neutral-600"
                                type="email"
                                placeholder="Enter your email"
                                autoComplete="email"
                                required
                                autoFocus
                                defaultValue={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <SubmitButton isSuccessful={false}>Continue</SubmitButton>
                        <p className="text-center text-neutral-900">
                            <Link
                                href="/login"
                                className="font-bold text-neutral-900 hover:underline"
                            >
                                Return to Sign in
                            </Link>
                        </p>
                    </Form>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ForgotPassword;