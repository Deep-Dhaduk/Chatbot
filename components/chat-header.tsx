'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useWindowSize } from 'usehooks-ts';

import { SidebarToggle } from '@/components/sidebar-toggle';
import { Button } from '@/components/ui/button';
import { useSidebar } from './ui/sidebar';
import { memo, useState } from 'react';
import { VisibilityType } from './visibility-selector';
import { Settings } from 'lucide-react';
import SidebarSettings from './sidebar-settings';
import SignOutModal from './sign-out-modal';

function PureChatHeader({
  chatId,
  selectedModelId,
  selectedVisibilityType,
  isReadonly,
}: {
  chatId: string;
  selectedModelId: string;
  selectedVisibilityType: VisibilityType;
  isReadonly: boolean;
}) {
  const router = useRouter();
  const { open } = useSidebar();

  const { width: windowWidth } = useWindowSize();

  const [openSettingSidebar, setOpenSettingSidebar] = useState(false);
  const [showSignOutModal, setShowSignOutModal] = useState(false);

  return (
    <header className="flex justify-between sticky top-0 items-center px-4 md:px-6 gap-2 min-h-11 h-11 border-b bg-background border-neutral-200">
      <SidebarToggle />
      <Link
        href="/"
        className="text-sm text-neutral-900 font-bold flex items-center"
      >
        <Image src="/images/logo.svg" alt='logo' width={28} height={28} />
        <p className='text-neutral-900 font-bold text-sm leading-5 dark:pl-2'>FranChat</p>
      </Link>

      <div className='flex gap-2'>
        <Button
          variant="outline"
          className="size-7 p-0"
          onClick={() => setOpenSettingSidebar(true)}
        >
          <Settings className='size-4' />
        </Button>
        <Button
          variant="outline"
          type="button"
          className="py-1 h-7 px-2 rounded-md sm:block hidden"
          onClick={() => setShowSignOutModal(true)}
        >
          Sign out
        </Button>
      </div>

      <SignOutModal
        showSignOutModal={showSignOutModal}
        setShowSignOutModal={setShowSignOutModal}
      />

      <SidebarSettings
        openSettingSidebar={openSettingSidebar}
        setOpenSettingSidebar={setOpenSettingSidebar}
      />

      {/* {!isReadonly && (
        <ModelSelector
          selectedModelId={selectedModelId}
          className="order-1 md:order-2"
        />
      )}

      {!isReadonly && (
        <VisibilitySelector
          chatId={chatId}
          selectedVisibilityType={selectedVisibilityType}
          className="order-1 md:order-3"
        />
      )} */}

      {/* <Button
        className="bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-zinc-50 dark:text-zinc-900 hidden md:flex py-1.5 px-2 h-fit md:h-[34px] order-4 md:ml-auto"
        asChild
      >
        <Link
          href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fvercel%2Fai-chatbot&env=AUTH_SECRET,OPENAI_API_KEY&envDescription=Learn%20more%20about%20how%20to%20get%20the%20API%20Keys%20for%20the%20application&envLink=https%3A%2F%2Fgithub.com%2Fvercel%2Fai-chatbot%2Fblob%2Fmain%2F.env.example&demo-title=AI%20Chatbot&demo-description=An%20Open-Source%20AI%20Chatbot%20Template%20Built%20With%20Next.js%20and%20the%20AI%20SDK%20by%20Vercel.&demo-url=https%3A%2F%2Fchat.vercel.ai&stores=%5B%7B%22type%22:%22postgres%22%7D,%7B%22type%22:%22blob%22%7D%5D"
          target="_noblank"
        >
          <VercelIcon size={16} />
          Deploy with Vercel
        </Link>
      </Button> */}
    </header>
  );
}

export const ChatHeader = memo(PureChatHeader, (prevProps, nextProps) => {
  return prevProps.selectedModelId === nextProps.selectedModelId;
});
