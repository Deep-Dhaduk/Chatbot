"use client"

import React, { useEffect, useState } from 'react'
import { signOut } from 'next-auth/react';  
import { toast } from 'sonner';
import { Sheet, SheetContent } from './ui/sheet';
import { Button } from './ui/button';
import { CrossIcon, TrashIcon } from './icons';
import { SidebarContent, SidebarFooter, SidebarHeader } from './ui/sidebar';
import { useTheme } from 'next-themes';
import { fetcher } from '@/lib/utils';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';

type SidebarSettingsProps = {
    openSettingSidebar: boolean;
    setOpenSettingSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}

const options = {
    tone: [
        { label: 'Formal', value: 'formal' },
        { label: 'Informal', value: 'informal' },
        { label: 'Optimistic', value: 'optimistic' },
        { label: 'Friendly', value: 'friendly' },
        { label: 'Curious', value: 'curious' },
        { label: 'Assertive', value: 'assertive' },
        { label: 'Surprised', value: 'surprised' },
        { label: 'Co-operative', value: 'cooperative' }
    ],
    length: [
        { label: 'Auto', value: 'auto' },
        { label: 'Short', value: 'short' },
        { label: 'Medium', value: 'medium' },
        { label: 'Long', value: 'long' }
    ],
    technique: [
        { label: 'None', value: 'none' },
        { label: 'PAS Copywriting', value: 'pas_copywriting' },
        { label: 'Perfect Webinar Formula by Russell Brunson', value: 'perfect-webinar-formula-by-russel-bronson"' },
        { label: 'PASTOR Framework', value: 'pastor_framework' },
        { label: 'AIDA Copywriting', value: 'aida_copywriting' },
        { label: '5 Basic Objections Framework', value: 'objections_framework' }
    ]
};

const SidebarSettings = ({ openSettingSidebar, setOpenSettingSidebar }: SidebarSettingsProps) => {
    const { setTheme, theme } = useTheme();
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [selectedOptions, setSelectedOptions] = useState({
        darkMode: theme === 'dark',
        tone: '',
        length: '',
        technique: ''
    });

    const handleSelectionChange = async (key: 'darkMode' | 'tone' | 'length' | 'technique', value: string | boolean) => {
        setSelectedOptions((prev) => ({ ...prev, [key]: value }));

        if (key === 'darkMode') {
            setTheme(value ? 'dark' : 'light');
            fetch('/api/setting', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ darkMode: value })
            }).catch((error) => console.error("Error updating dark mode:", error));
        }
    };

    const SelectionGroup = ({ title, type }: { title: string; type: 'tone' | 'length' | 'technique' }) => (
        <div className='flex gap-2 flex-col'>
            <h6 className='text-[#50586D] dark:text-neutral-600 text-xs font-medium'>{title}</h6>
            <div className='flex gap-2 flex-wrap'>
                {options[type].map(({ label, value }) => (
                    <label key={value} className="cursor-pointer">
                        <input
                            type="checkbox"
                            className="hidden peer"
                            checked={selectedOptions[type] === value}
                            onChange={() => handleSelectionChange(type, value)}
                        />
                        <div className={`h-6 rounded-md bg-neutral-100 dark:bg-[#111114] text-xs font-medium py-1 px-3 border border-neutral-200 
                            ${selectedOptions[type] === value ? '!border-[#21242A] dark:!border-[#9CA5B7] dark:bg-[#21242A]' : ''}`}>
                            {label}
                        </div>
                    </label>
                ))}
            </div>
        </div>
    );

    const saveSettings = async () => {

        try {
            const response = await fetch('/api/setting', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(selectedOptions)
            });

            if (!response.ok) {
                throw new Error('Failed to update settings');
            }

            const updatedSettings = await response.json();

            setSelectedOptions(updatedSettings);
            setTheme(updatedSettings.darkMode ? "dark" : "light");
            toast.success("Settings updated successfully")
        } catch (error) {
            console.error("Error saving settings:", error);
        }
    };

    const handledelete = async () => {
        try {
            const response = await fetch(`/api/user`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' }
            });

            if (!response.ok) {
                throw new Error(`Failed to delete user: ${response.statusText}`);
            }

            toast.success("User Deleted Successfully")
            await signOut({
                redirectTo: '/',
            });

        } catch (error) {
            console.error('Error deleting user:', error);
            toast.success("Failed to delete user")
        }
    }

    const getSettingData = async () => {
        const result = await fetcher('/api/setting')
        setTheme(result?.setting?.darkMode === true ? "dark" : "light")
        setSelectedOptions({
            darkMode: result?.setting?.darkMode ?? false,
            tone: result?.setting?.tone || '',
            length: result?.setting?.length || '',
            technique: result?.setting?.technique || ''
        });
    }

    useEffect(() => {
        getSettingData()
    }, [])



    return (
        <Sheet open={openSettingSidebar} onOpenChange={setOpenSettingSidebar}>
            <SheetContent
                data-sidebar="sidebar"
                data-mobile="true"
                className="sm:w-[333px] w-full max-w-[360px] bg-white dark:bg-[#18181C] p-0 [&>button]:hidden"
                side='right'
            >
                <div className="flex size-full flex-col">
                    <SidebarHeader className='p-4 border-b border-b-neutral-200 flex-row justify-between'>
                        <p className='text-neutral-900 font-medium text-base leading-6'>Settings</p>
                        <Button
                            variant="ghost"
                            type="button"
                            className="p-0 h-auto"
                            onClick={() => setOpenSettingSidebar(false)}
                        >
                            <CrossIcon />
                        </Button>
                    </SidebarHeader>
                    <form className='h-[calc(100vh-57px)]' onSubmit={(e) => { e.preventDefault(), saveSettings(); }}>
                        <SidebarContent className='p-4 gap-0 h-[calc(100%-69px)] justify-between'>
                            <div>
                                <div className='flex justify-between items-center mb-6'>
                                    <h5 className='text-neutral-900 text-xs font-bold'>Dark Mode</h5>
                                    <div
                                        onClick={() => handleSelectionChange("darkMode", !selectedOptions.darkMode)}
                                        className={`relative w-[26px] h-4 flex items-center rounded-full p-px transition-colors duration-300 border border-neutral-200 ${selectedOptions.darkMode ? "bg-white" : "bg-[#F2F4F7]"}`}
                                    >
                                        <div
                                            className={`size-3 rounded-full shadow-md transition-transform duration-300 border ${selectedOptions.darkMode ? "translate-x-2.5 bg-[#111114] border-[#F2F4F7]" : "translate-x-0 bg-white border-[#E5E9F0]"}`}
                                        />
                                    </div>
                                </div>
                                <h4 className='text-neutral-900 font-bold text-sm mb-4'>Writing Settings</h4>
                                <div className='space-y-4'>
                                    <SelectionGroup title="Tone" type="tone" />
                                    <SelectionGroup title="Length" type="length" />
                                    <SelectionGroup title="Technique" type="technique" />
                                </div>
                            </div>
                            <Button type="button" onClick={() => setShowDeleteDialog(true)} variant="ghost" className='!bg-transparent !w-fit !p-0 !h-fit !text-[#F94D63]'><TrashIcon />Delete Account</Button>
                            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                                <AlertDialogContent className='max-w-[560px] w-[calc(100%-32px)] rounded-xl sm:p-6 p-4'>
                                    <AlertDialogHeader className='text-start'>
                                        <AlertDialogTitle>Delete Account</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            You’re about to delete your FranChat account. Stay connected for expert franchise insights and personalized recommendations.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter className='flex-row justify-end'>
                                        <AlertDialogAction
                                            className='max-w-[140px] w-full text-base font-medium m-0 border border-neutral-200 !bg-transparent text-neutral-900'
                                            onClick={handledelete}>
                                            Delete
                                        </AlertDialogAction>
                                        <AlertDialogCancel className='max-w-[140px] w-full text-base font-medium !ml-3 mt-0 border-none bg-primary text-white hover:bg-primary/90 dark:bg-[#323845]'>
                                            Cancel
                                        </AlertDialogCancel>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </SidebarContent>
                        <SidebarFooter className='border-t border-neutral-200 p-4'>
                            <Button type="submit" className="py-1.5 h-9 w-full dark:bg-[#323845]">
                                Save
                            </Button>
                        </SidebarFooter>
                    </form>
                </div>
            </SheetContent>
        </Sheet>
    )
}

export default SidebarSettings