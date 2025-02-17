'use client';

import type { User } from 'next-auth';
import { useRouter } from 'next/navigation';

import {  MessageIcon } from '@/components/icons';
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
import Link from 'next/link';

export function AppSidebar({ user }: { user: User | undefined }) {
  const router = useRouter();
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar className="group-data-[side=left]:border-r-0">
      <SidebarHeader className='pt-3 px-0'>
        <SidebarMenu className='gap-4'>
          <Link
            href="/"
            onClick={() => {
              setOpenMobile(false);
            }}
            className="text-sm text-neutral-900 font-medium px-6 border-b border-neutral-200 pb-3"
          >
            Chats
          </Link>
          <Button
            type="button"
            className="px-2 py-1 h-fit mx-4"
            onClick={() => {
              setOpenMobile(false);
              router.push('/');
              router.refresh();
            }}
          >
            <MessageIcon />
            New Chat
          </Button>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarHistory user={user} />
      </SidebarContent>
      <SidebarFooter>{user && <SidebarUserNav user={user} />}</SidebarFooter>
    </Sidebar>
  );
}
