"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { SubmitButton } from './submit-button';
import { Button } from './ui/button';
import { EyeClosedIcon, EyeIcon, LoaderIcon } from './icons';
import { toast } from 'sonner';

const ResetPassword = () => {
    const searchParams = useSearchParams();
    const token = searchParams.get("token");
    const router = useRouter();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setPasswordError("Passwords do not match.");
            return;
        }

        try {
            const response = await fetch(`/api/auth/reset-password`, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: userEmail?.toLowerCase(),
                    password: password
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Something went wrong.");
            } else {
                toast.error("Password successfully reset!");
                setTimeout(() => {
                    router.push("/login");
                }, 2000);
            }
        } catch (error) {
            setError("Network error. Please try again.");
        }
    };

    const verifyToken = async () => {
        try {
            const response = await fetch("/api/auth/verify-user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token }),
            });

            const data = await response.json();

            if (response.ok && data.status === "success") {
                setUserEmail(data.data.userEmail);
            } else {
                setError(data.message);
                toast.error(data.message);
                setTimeout(() => {
                    router.push("/forgot-password");
                }, 2000);
            }
        } catch (error) {
            setError("An unexpected error occurred.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!token) {
            setIsLoading(false);
            setError("Invalid or missing token.");
            return;
        }
        verifyToken();
    }, [token]);

    return (
        <AnimatePresence mode="wait">
            <div className="flex flex-col h-dvh w-screen md:pt-0 items-center justify-center bg-background">
                {isLoading ? (
                    <svg aria-hidden="true" className="w-8 h-8 text-neutral-200 animate-spin fill-neutral-900" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                    </svg>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5 }}
                        className='w-full sm:max-w-[480px] max-w-[400px]'
                    >
                        <div className="w-full sm:max-w-[480px] max-w-[400px] overflow-hidden rounded-xl sm:py-10 sm:border border-neutral-200">
                            <h3 className="sm:text-2xl text-xl leading-8 font-bold text-neutral-900 text-center">
                                Create Password
                            </h3>

                            {/* {error && <p className="text-center text-red-500">{error}</p>} */}

                            <form onSubmit={handleSubmit} className="flex flex-col gap-6 sm:px-10 px-4 mt-6">
                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="password" className="text-neutral-600 font-medium leading-[19px]">
                                        Password
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            id="password"
                                            name="password"
                                            className="text-sm h-9 border-neutral-200 rounded-lg text-neutral-900 placeholder:text-neutral-600"
                                            type={showPassword ? "text" : "password"}
                                            placeholder='Create Password'
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <EyeIcon color='#737B8F' /> : <EyeClosedIcon color='#737B8F' size={20} />}
                                        </Button>
                                    </div>
                                </div>

                                {/* Confirm Password Field */}
                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="confirmPassword" className="text-neutral-600 font-medium leading-[19px]">
                                        Confirm Password
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            className="text-sm h-9 border-neutral-200 rounded-lg text-neutral-900 placeholder:text-neutral-600"
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder='Confirm Password'
                                            required
                                            value={confirmPassword}
                                            onChange={(e) => {
                                                setConfirmPassword(e.target.value);
                                                setPasswordError(""); // Clear error when user types
                                            }}
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                            {showConfirmPassword ? <EyeIcon color='#737B8F' /> : <EyeClosedIcon color='#737B8F' size={20} />}
                                        </Button>
                                    </div>
                                    {passwordError && <p className="text-red-500 text-sm">{passwordError}</p>}
                                </div>
                                <SubmitButton isSuccessful={false} >
                                    Confirm
                                </SubmitButton>
                            </form>
                        </div>
                    </motion.div>
                )}
            </div>
        </AnimatePresence>
    );
};

export default ResetPassword;
