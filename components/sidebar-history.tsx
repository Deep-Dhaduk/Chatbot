'use client';

import { isToday, isYesterday, subMonths, subWeeks } from 'date-fns';
import Link from 'next/link';
import { useParams, usePathname, useRouter } from 'next/navigation';
import type { User } from 'next-auth';
import { memo, useEffect, useState } from 'react';
import { toast } from 'sonner';
import useSWR from 'swr';

import {
  CheckCircleFillIcon,
  GlobeIcon,
  LockIcon,
  MoreHorizontalIcon,
  ShareIcon,
  TrashIcon,
} from '@/components/icons';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import type { Chat } from '@/lib/db/schema';
import { fetcher } from '@/lib/utils';
import { useChatVisibility } from '@/hooks/use-chat-visibility';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { MoreVerticalIcon } from 'lucide-react';

type GroupedChats = {
  today: Chat[];
  yesterday: Chat[];
  lastWeek: Chat[];
  lastMonth: Chat[];
  older: Chat[];
};

const PureChatItem = ({
  chat,
  isActive,
  onDelete,
  setOpenMobile,
}: {
  chat: Chat;
  isActive: boolean;
  onDelete: (chatId: string) => void;
  setOpenMobile: (open: boolean) => void;
}) => {
  const { visibilityType, setVisibilityType } = useChatVisibility({
    chatId: chat.id,
    initialVisibility: chat.visibility,
  });

  const [translateX, setTranslateX] = useState(0);
  const [isSwiped, setIsSwiped] = useState(false);

  const handleTouchStart = (event: any) => {
    const touchStartX = event.touches[0].clientX;
    event.currentTarget.dataset.startX = touchStartX.toString();
  };

  const handleTouchMove = (event: any) => {
    event.preventDefault();
    const touchStartX = Number(event.currentTarget.dataset.startX);
    const touchCurrentX = event.touches[0].clientX;
    const moveDistance = touchCurrentX - touchStartX;

    // Allow swiping right to close
    if (isSwiped && moveDistance > 0) {
      setTranslateX(Math.min(moveDistance - 90, 0)); // Limit closing to 0
    } else if (!isSwiped && moveDistance < 0) {
      setTranslateX(Math.max(moveDistance, -90)); // Limit swipe left
    }
  };

  const handleTouchEnd = () => {
    if (translateX < -60) {
      setIsSwiped(true);
      setTranslateX(-90);
    } else {
      setIsSwiped(false);
      setTranslateX(0);
    }
  };

  // Tap anywhere to close
  const handleClick = () => {
    if (isSwiped) {
      setIsSwiped(false);
      setTranslateX(0);
    }
  };

  return (
    <SidebarMenuItem className='sm:!pl-2'>
      <div className="relative overflow-hidden sm:hidden" onClick={handleClick}>
        <div
          className="absolute right-0 top-0 h-full pl-[7px] w-24 bg-[#F94D63] flex items-center justify-center text-white"
          onClick={() => onDelete(chat.id)}
        >
          <TrashIcon />
          <span className="ml-1 font-medium relative top-px">Delete</span>
        </div>

        <div
          className={`flex items-center h-10 bg-white dark:bg-[#18181c] transition-transform duration-300 ease-in-out ${isSwiped ? "translate-x-[-90px] rounded-md " : "px-4"
            }`}
          style={{ transform: `translateX(${translateX}px)` }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <SidebarMenuButton asChild isActive={isActive} className='h-10 px-4'>
            <Link href={`/chat/${chat.id}`} onClick={() => setOpenMobile(false)} className='!text-neutral-900 text-xs py-3 !pl-4 hover:!bg-neutral-100 data-[state=open]:hover:!bg-neutral-100 data-[active=true]:!bg-neutral-100'>
              <span>{chat.title}</span>
            </Link>
          </SidebarMenuButton>
        </div>
      </div>

      <div className='history-tooltip'>
        <Tooltip>
          <TooltipTrigger asChild>
            <SidebarMenuButton asChild isActive={isActive} className='h-10 sm:flex hidden'>
              <Link href={`/chat/${chat.id}`} onClick={() => setOpenMobile(false)} className='!text-neutral-900 text-xs py-3 !pl-4 hover:!bg-neutral-100 data-[state=open]:hover:!bg-neutral-100 data-[active=true]:!bg-neutral-100'>
                <span>{chat.title}</span>
              </Link>
            </SidebarMenuButton>
          </TooltipTrigger>
          <TooltipContent side='bottom' align='start' className='text-xs sidebar-history pointer-events-none'>
            {chat.title}
          </TooltipContent>
        </Tooltip>
      </div>

      <DropdownMenu modal={true}>
        <DropdownMenuTrigger asChild>
          <SidebarMenuAction
            className="top-2.5 data-[state=open]:!bg-neutral-100 hover:!bg-neutral-100 mr-0.5 peer-data-[size=default]/menu-button:top-2.5 sm:!flex !hidden"
            showOnHover={!isActive}
          >
            <MoreVerticalIcon />
            <span className="sr-only">More</span>
          </SidebarMenuAction>
        </DropdownMenuTrigger>

        <DropdownMenuContent side="bottom" align="start" className='p-0.5 !w-[150px] border-neutral-200'>
          <DropdownMenuItem
            className="cursor-pointer text-[#F94D63] focus:bg-[#F94D63]/15 focus:text-[#F94D63]"
            onSelect={() => onDelete(chat.id)}
          >
            <TrashIcon />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  );
};

export const ChatItem = memo(PureChatItem, (prevProps, nextProps) => {
  if (prevProps.isActive !== nextProps.isActive) return false;
  return true;
});

export function SidebarHistory({ user }: { user: User | undefined }) {
  const { setOpenMobile } = useSidebar();
  const { id } = useParams();
  const pathname = usePathname();
  const {
    data: history,
    isLoading,
    mutate,
  } = useSWR<Array<Chat>>(user ? '/api/history' : null, fetcher, {
    fallbackData: [],
  });

  useEffect(() => {
    mutate();
  }, [pathname, mutate]);

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const router = useRouter();
  const handleDelete = async () => {
    const deletePromise = fetch(`/api/chat?id=${deleteId}`, {
      method: 'DELETE',
    });

    toast.promise(deletePromise, {
      loading: 'Deleting chat...',
      success: () => {
        mutate((history) => {
          if (history) {
            return history.filter((h) => h.id !== id);
          }
        });
        return 'Chat deleted successfully';
      },
      error: 'Failed to delete chat',
    });

    setShowDeleteDialog(false);

    if (deleteId === id) {
      router.push('/');
    }
  };

  if (!user) {
    return (
      <SidebarGroup>
        <SidebarGroupContent>
          <div className="px-2 text-zinc-500 w-full flex flex-row justify-center items-center text-sm gap-2">
            Login to save and revisit previous chats!
          </div>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  if (isLoading) {
    return (
      <SidebarGroup>
        <div className="sm:px-2 px-4 pb-1 text-xs text-neutral-900 font-bold">
          Today
        </div>
        <SidebarGroupContent>
          <div className="flex flex-col">
            {[44, 32, 28, 64, 52].map((item) => (
              <div
                key={item}
                className="rounded-md h-8 flex gap-2 px-2 items-center"
              >
                <div
                  className="h-4 rounded-md flex-1 max-w-[--skeleton-width] bg-sidebar-accent-foreground/10"
                  style={
                    {
                      '--skeleton-width': `${item}%`,
                    } as React.CSSProperties
                  }
                />
              </div>
            ))}
          </div>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  if (history?.length === 0) {
    return (
      <SidebarGroup>
        <SidebarGroupContent>
          <div className="px-2 text-zinc-500 w-full flex flex-row justify-center items-center text-sm gap-2">
            Your conversations will appear here once you start chatting!
          </div>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  const groupChatsByDate = (chats: Chat[]): GroupedChats => {
    const now = new Date();
    const oneWeekAgo = subWeeks(now, 1);
    const oneMonthAgo = subMonths(now, 1);

    return chats.reduce(
      (groups, chat) => {
        const chatDate = new Date(chat.createdAt);

        if (isToday(chatDate)) {
          groups.today.push(chat);
        } else if (isYesterday(chatDate)) {
          groups.yesterday.push(chat);
        } else if (chatDate > oneWeekAgo) {
          groups.lastWeek.push(chat);
        } else if (chatDate > oneMonthAgo) {
          groups.lastMonth.push(chat);
        } else {
          groups.older.push(chat);
        }

        return groups;
      },
      {
        today: [],
        yesterday: [],
        lastWeek: [],
        lastMonth: [],
        older: [],
      } as GroupedChats,
    );
  };

  return (
    <>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {history &&
              (() => {
                const groupedChats = groupChatsByDate(history);

                return (
                  <div className='space-y-4'>
                    {groupedChats.today.length > 0 && (
                      <div>
                        <div className="sm:px-2 px-4 pb-1 text-xs text-neutral-900 font-bold">
                          Today
                        </div>
                        {groupedChats.today.map((chat) => (
                          <ChatItem
                            key={chat.id}
                            chat={chat}
                            isActive={chat.id === id}
                            onDelete={(chatId) => {
                              setDeleteId(chatId);
                              setShowDeleteDialog(true);
                            }}
                            setOpenMobile={setOpenMobile}
                          />
                        ))}
                      </div>
                    )}

                    {groupedChats.yesterday.length > 0 && (
                      <div>
                        <div className="sm:px-2 px-4 pb-1 text-xs text-neutral-900 font-bold">
                          Yesterday
                        </div>
                        {groupedChats.yesterday.map((chat) => (
                          <ChatItem
                            key={chat.id}
                            chat={chat}
                            isActive={chat.id === id}
                            onDelete={(chatId) => {
                              setDeleteId(chatId);
                              setShowDeleteDialog(true);
                            }}
                            setOpenMobile={setOpenMobile}
                          />
                        ))}
                      </div>
                    )}

                    {groupedChats.lastWeek.length > 0 && (
                      <div>
                        <div className="sm:px-2 px-4 pb-1 text-xs text-neutral-900 font-bold">
                          Last 7 days
                        </div>
                        {groupedChats.lastWeek.map((chat) => (
                          <ChatItem
                            key={chat.id}
                            chat={chat}
                            isActive={chat.id === id}
                            onDelete={(chatId) => {
                              setDeleteId(chatId);
                              setShowDeleteDialog(true);
                            }}
                            setOpenMobile={setOpenMobile}
                          />
                        ))}
                      </div>
                    )}

                    {groupedChats.lastMonth.length > 0 && (
                      <div>
                        <div className="sm:px-2 px-4 pb-1 text-xs text-neutral-900 font-bold">
                          Last 30 days
                        </div>
                        {groupedChats.lastMonth.map((chat) => (
                          <ChatItem
                            key={chat.id}
                            chat={chat}
                            isActive={chat.id === id}
                            onDelete={(chatId) => {
                              setDeleteId(chatId);
                              setShowDeleteDialog(true);
                            }}
                            setOpenMobile={setOpenMobile}
                          />
                        ))}
                      </div>
                    )}

                    {groupedChats.older.length > 0 && (
                      <div>
                        <div className="sm:px-2 px-4 pb-1 text-xs text-neutral-900 font-bold">
                          Older
                        </div>
                        {groupedChats.older.map((chat) => (
                          <ChatItem
                            key={chat.id}
                            chat={chat}
                            isActive={chat.id === id}
                            onDelete={(chatId) => {
                              setDeleteId(chatId);
                              setShowDeleteDialog(true);
                            }}
                            setOpenMobile={setOpenMobile}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className='max-w-[560px] w-[calc(100%-32px)] rounded-xl sm:p-6 p-4'>
          <AlertDialogHeader className='text-start'>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              chat and remove it from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className='flex-row justify-end'>
            <AlertDialogAction
              onClick={handleDelete}
              className='max-w-[140px] w-full text-base font-medium m-0 border border-neutral-200 !bg-transparent text-neutral-900'>
              Continue
            </AlertDialogAction>
            <AlertDialogCancel className='max-w-[140px] w-full text-base font-medium !ml-3 mt-0 border-none bg-primary text-white hover:bg-primary/90 dark:bg-[#323845]'>
              Cancel
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
