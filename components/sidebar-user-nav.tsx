'use client';

import type { User } from 'next-auth';

import {
  SidebarMenu,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Button } from './ui/button';
import { useState } from 'react';
import SignOutModal from './sign-out-modal';

export function SidebarUserNav({ user }: { user: User }) {
  const [showSignOutModal, setShowSignOutModal] = useState(false);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Button
          variant="outline"
          type="button"
          className="py-1.5 h-8 w-full"
          onClick={() => setShowSignOutModal(true)}
        >
          Sign out
        </Button>
        <SignOutModal
          showSignOutModal={showSignOutModal}
          setShowSignOutModal={setShowSignOutModal}
        />
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
