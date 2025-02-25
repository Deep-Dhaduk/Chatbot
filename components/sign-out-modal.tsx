import React from 'react'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { signOut } from 'next-auth/react';

type SignOutModalProps = {
    showSignOutModal: boolean;
    setShowSignOutModal: React.Dispatch<React.SetStateAction<boolean>>
}

const SignOutModal = ({ showSignOutModal, setShowSignOutModal }: SignOutModalProps) => {
    return (
        <AlertDialog open={showSignOutModal} onOpenChange={setShowSignOutModal}>
            <AlertDialogContent className='max-w-[560px] w-[calc(100%-32px)] rounded-xl sm:p-6 p-4'>
                <AlertDialogHeader className='text-start'>
                    <AlertDialogTitle>Sign Out?</AlertDialogTitle>
                    <AlertDialogDescription>
                        You’re about to leave FranChat. Stay connected for expert franchise insights and personalized recommendations.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className='flex-row justify-end'>
                    <AlertDialogAction
                        className='max-w-[140px] w-full text-base font-medium m-0 border border-neutral-200 !bg-transparent text-neutral-900'
                        onClick={() => {
                            signOut({
                                redirectTo: '/',
                            });
                        }}>
                        Log Out
                    </AlertDialogAction>
                    <AlertDialogCancel className='max-w-[140px] w-full text-base font-medium !ml-3 mt-0 border-none bg-primary text-white hover:bg-primary/90 dark:bg-[#323845]'>
                        Cancel
                    </AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default SignOutModal