"use client";
import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

interface EmailSentMessageProps {
    email: string;
}

const EmailSentMessage = ({ email }: EmailSentMessageProps) => {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-full sm:max-w-[480px] max-w-[400px] overflow-hidden rounded-xl sm:py-10 sm:border border-neutral-200">
                    <h3 className="sm:text-2xl text-xl leading-8 font-bold text-neutral-900 text-center mb-1">Email sent</h3>
                    <p className="sm:px-10 px-4 text-sm text-center text-[#737B8F] dark:text-[#9CA5B7]">
                        We’ve sent the instructions to <span className='text-neutral-900'>{email} <Link href="/login" className='text-[#061A3A] dark:text-[#5C78A4]'>(<span className='underline underline-offset-[3px]'>change</span>)</Link></span>
                    </p>
                    <p className="text-center text-neutral-900 mt-6">
                        <Link
                            href="/login"
                            className="font-bold text-neutral-900 hover:underline"
                        >
                            Return to Sign in
                        </Link>
                    </p>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default EmailSentMessage;
