import { ChatRequestOptions, Message } from 'ai';
import QuerySuggestions from './query-suggestions';
import { PreviewMessage, ThinkingMessage } from './message';
import { useScrollToBottom } from './use-scroll-to-bottom';
import { memo } from 'react';
import { Vote } from '@/lib/db/schema';
import equal from 'fast-deep-equal';
import { FolderIcon, KnowledgeIcon, MessageIcon, ReasoningIcon } from './icons';

interface MessagesProps {
  chatId: string;
  isLoading: boolean;
  votes: Array<Vote> | undefined;
  messages: Array<Message>;
  setMessages: (
    messages: Message[] | ((messages: Message[]) => Message[]),
  ) => void;
  reload: (
    chatRequestOptions?: ChatRequestOptions,
  ) => Promise<string | null | undefined>;
  isReadonly: boolean;
  isArtifactVisible: boolean;
  suggestions: string[];
  setInput: (value: string) => void;
}

const staticActions = [
  {
    icon: <MessageIcon size={24} />,
    title: 'Natural Language Conversations',
    label: 'Chat naturally about Franchise topics',
  },
  {
    icon: <KnowledgeIcon size={24} />,
    title: 'Franchise Industry Knowledge Base',
    label: `Access expert franchise insights`,
  },
  {
    icon: <FolderIcon size={24} />,
    title: 'Personalized Recommendations',
    label: `Get tailored franchise advice`,
  },
  {
    icon: <ReasoningIcon size={24} />,
    title: 'Multi-Step Advanced Reasoning',
    label: 'Complex problem-solving support',
  },
];

function PureMessages({
  chatId,
  isLoading,
  votes,
  messages,
  setMessages,
  reload,
  isReadonly,
  suggestions,
  setInput
}: MessagesProps) {

  const [messagesContainerRef, messagesEndRef] =
    useScrollToBottom<HTMLDivElement>();

  return (
    <div
      ref={messagesContainerRef}
      className="flex flex-col min-w-0 max-w-[700px] mx-auto gap-6 w-full"
    >
      {/* {messages.length === 0 && <Overview />} */}
      {messages.length === 0 &&
        <div className='flex flex-col gap-4 w-full'>
          <p className="text-neutral-900 text-2xl font-bold text-center">
            What can I help with?
          </p>
          <div className='grid lg:grid-cols-2 grid-cols-1 gap-4 w-full'>
            {staticActions.map((staticAction, index) => (
              <div
                key={index}
                className="text-left border border-neutral-200 rounded-xl p-4 gap-2.5 !bg-transparent flex items-center"
              >
                {staticAction.icon}
                <div>
                  <p className="font-medium text-sm text-neutral-900 mb-1">{staticAction.title}</p>
                  <p className="text-xs text-neutral-300">
                    {staticAction.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>}

      {
        messages.map((message, index) => (
          <PreviewMessage
            key={index}
            chatId={chatId}
            message={message}
            isLoading={isLoading && messages.length - 1 === index}
            vote={votes?.find((vote) => vote.messageId === message.id)}
            setMessages={setMessages}
            reload={reload}
            isReadonly={isReadonly}
          />
        ))
      }

      {
        isLoading &&
        messages.length > 0 &&
        messages[messages.length - 1].role === 'user' && <ThinkingMessage />
      }

      <QuerySuggestions setInput={setInput} suggestions={suggestions} />

      <div
        ref={messagesEndRef}
        className="shrink-0 min-w-[24px] -mt-6"
      />
    </div >
  );
}

export const Messages = memo(PureMessages, (prevProps, nextProps) => {
  if (prevProps.isArtifactVisible && nextProps.isArtifactVisible) return true;

  if (prevProps.isLoading !== nextProps.isLoading) return false;
  if (prevProps.suggestions.length !== nextProps.suggestions.length) return false;
  if (prevProps.messages.length !== nextProps.messages.length) return false;
  if (!equal(prevProps.messages, nextProps.messages)) return false;
  if (!equal(prevProps.votes, nextProps.votes)) return false;

  return true;
});
