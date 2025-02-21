"use client"

import React, { useState } from 'react'
import { Sheet, SheetContent } from './ui/sheet';
import { Button } from './ui/button';
import { CrossIcon } from './icons';
import { SidebarContent, SidebarFooter, SidebarHeader } from './ui/sidebar';
import { useTheme } from 'next-themes';

type SidebarSettingsProps = {
    openSettingSidebar: boolean;
    setOpenSettingSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}

const SidebarSettings = ({ openSettingSidebar, setOpenSettingSidebar }: SidebarSettingsProps) => {
    const { setTheme, theme } = useTheme();
    const [selectedTone, setSelectedTone] = useState<string>();
    const [selectedLength, setSelectedLength] = useState<string>();
    const [selectedTechnique, setSelectedTechnique] = useState<string>();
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
                            onClick={() => {
                                setOpenSettingSidebar(false);
                            }}
                        >
                            <CrossIcon />
                        </Button>
                    </SidebarHeader>
                    <form className='h-[calc(100vh-57px)]'>
                        <SidebarContent className='p-4 gap-0 h-[calc(100%-69px)]'>
                            {/* onSelect={() => setTheme(theme === 'dark' ? 'light' : 'dark')} */}
                            <div className='flex justify-between items-center mb-6'>
                                <h5 className='text-neutral-900 text-xs font-bold'>Dark Mode</h5>
                                <div
                                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                    className={`relative w-[26px] h-4 flex items-center rounded-full p-px transition-colors duration-300 border border-neutral-200 ${theme === 'dark' ? "bg-white" : "bg-[#F2F4F7]"}`}
                                >
                                    <div
                                        className={`size-3 rounded-full shadow-md transition-transform duration-300 border ${theme === 'dark' ? "translate-x-2.5 bg-[#111114] border-[#F2F4F7]" : "translate-x-0 bg-white border-[#E5E9F0]"}`}
                                    />
                                </div>
                            </div>
                            <h4 className='text-neutral-900 font-bold text-sm mb-4'>Writing Settings</h4>
                            <div className='space-y-4'>
                                <div className='flex gap-2 flex-col'>
                                    <h6 className='text-[#50586D] dark:text-neutral-600 text-xs font-medium'>Tone</h6>
                                    <div className='flex gap-2 flex-wrap'>
                                        {['Formal', 'Informal', 'Optimistic', 'Friendly', 'Curious', 'Assertive', 'Surprised', 'Co-operative'].map((tone) =>
                                            <label key={tone} className="cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    className="hidden peer"
                                                    checked={selectedTone === tone}
                                                    onChange={() => setSelectedTone(tone)}
                                                />
                                                <div className={`h-6 rounded-md bg-neutral-100 dark:bg-[#111114] text-xs font-medium py-1 px-3 border border-neutral-200
                                               ${selectedTone === tone ? 'border-[#21242A] dark:border-[#9CA5B7] dark:bg-[#21242A]' : ''}
                                           `}>
                                                    {tone}
                                                </div>
                                            </label>
                                        )}
                                    </div>
                                </div>
                                <div className='flex gap-2 flex-col'>
                                    <h6 className='text-[#50586D] dark:text-neutral-600 text-xs font-medium'>Length</h6>
                                    <div className='flex gap-2 flex-wrap'>
                                        {['Auto', 'Short', 'Medium', 'Long'].map((length) =>
                                            <label key={length} className="cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    className="hidden peer"
                                                    checked={selectedLength === length}
                                                    onChange={() => setSelectedLength(length)}
                                                />
                                                <div className={`h-6 rounded-md bg-neutral-100 dark:bg-[#111114] text-xs font-medium py-1 px-3 border border-neutral-200
                                               ${selectedLength === length ? 'border-[#21242A] dark:border-[#9CA5B7] dark:bg-[#21242A]' : ''}
                                           `}>
                                                    {length}
                                                </div>
                                            </label>
                                        )}
                                    </div>
                                </div>
                                <div className='flex gap-2 flex-col'>
                                    <h6 className='text-[#50586D] dark:text-neutral-600 text-xs font-medium'>Technique</h6>
                                    <div className='flex gap-2 flex-wrap'>
                                        {['None', 'PAS copywriting', 'Perfect webinar formula by Russel Brunson', 'PASTOR Framework', 'AIDA copywriting', '5 Basic objections framework'].map((technique) =>
                                            <label key={technique} className="cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    className="hidden peer"
                                                    checked={selectedTechnique === technique}
                                                    onChange={() => setSelectedTechnique(technique)}
                                                />
                                                <div className={`h-6 rounded-md bg-neutral-100 dark:bg-[#111114] text-xs font-medium py-1 px-3 border border-neutral-200
                                               ${selectedTechnique === technique ? 'border-[#21242A] dark:border-[#9CA5B7] dark:bg-[#21242A]' : ''}
                                           `}>
                                                    {technique}
                                                </div>
                                            </label>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </SidebarContent>
                        <SidebarFooter className='border-t border-neutral-200 p-4'>
                            <Button
                                type="button"
                                className="py-1.5 h-9 w-full dark:bg-[#323845]"
                            >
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