'use client';

import type { User } from 'next-auth';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

import { CrossIcon, NewChatIcon } from '@/components/icons';
import { SidebarHistory } from '@/components/sidebar-history';
import { SidebarUserNav } from '@/components/sidebar-user-nav';
import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  useSidebar,
} from '@/components/ui/sidebar';

export function AppSidebar({ user }: { user: User | undefined }) {
  const router = useRouter();
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar className="group-data-[side=left]:border-r group-data-[side=left]:border-r-neutral-200">
      <SidebarHeader className='pt-0 px-0'>
        <SidebarMenu className='gap-4'>
          <Link
            href="/"
            onClick={() => {
              setOpenMobile(false);
            }}
            className="text-sm text-neutral-900 font-medium px-6 border-b border-neutral-200 py-3 sm:block hidden h-11"
          >
            Chats
          </Link>
          <div className='flex items-center sm:hidden justify-between w-full px-4 pt-3'>
            <Link
              href="/"
              className="text-sm text-neutral-900 font-bold flex items-center"
            >
              <Image src="/images/logo.svg" alt='logo' width={28} height={28} />
              <p className='text-neutral-900 font-bold text-sm leading-5 dark:pl-2'>FranChat</p>
            </Link>
            <Button
              variant="ghost"
              type="button"
              className="p-0 h-auto"
              onClick={() => {
                setOpenMobile(false);
              }}
            >
              <CrossIcon />
            </Button>
          </div>
          <Button
            type="button"
            className="px-2 py-1 h-fit mx-4 dark:bg-neutral-200"
            onClick={() => {
              setOpenMobile(false);
              router.push('/');
              router.refresh();
            }}
          >
            <NewChatIcon />
            New Chat
          </Button>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarHistory user={user} />
      </SidebarContent>
      <SidebarFooter className='border-t border-neutral-200 p-4 sm:hidden'>{user && <SidebarUserNav user={user} />}</SidebarFooter>
    </Sidebar>
  );
}
