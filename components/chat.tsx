'use client';

import type { Attachment, Message } from 'ai';
import { useChat } from 'ai/react';
import { useEffect, useState } from 'react';
import useSWR, { useSWRConfig } from 'swr';

import { ChatHeader } from '@/components/chat-header';
import type { Vote } from '@/lib/db/schema';
import { fetcher, generateUUID } from '@/lib/utils';

import { Artifact } from './artifact';
import { MultimodalInput } from './multimodal-input';
import { Messages } from './messages';
import { VisibilityType } from './visibility-selector';
import { useArtifactSelector } from '@/hooks/use-artifact';
import { toast } from 'sonner';
import { SuggestedActions } from './suggested-actions';

export function Chat({
  id,
  initialMessages,
  selectedChatModel,
  selectedVisibilityType,
  isReadonly,
}: {
  id: string;
  initialMessages: Array<Message>;
  selectedChatModel: string;
  selectedVisibilityType: VisibilityType;
  isReadonly: boolean;
}) {
  const { mutate } = useSWRConfig();

  const {
    messages,
    setMessages,
    handleSubmit,
    input,
    setInput,
    append,
    isLoading,
    stop,
    reload,
  } = useChat({
    id,
    body: { id, selectedChatModel: selectedChatModel },
    initialMessages,
    experimental_throttle: 100,
    sendExtraMessageFields: true,
    generateId: generateUUID,
    onFinish: () => {
      getSuggestions();
      mutate('/api/history');
    },
    onError: (error) => {
      toast.error('An error occured, please try again!');
    },
  });

  const { data: votes } = useSWR<Array<Vote>>(
    `/api/vote?chatId=${id}`,
    fetcher,
  );

  const [uploadQueue, setUploadQueue] = useState<Array<string>>([]);
  const [attachments, setAttachments] = useState<Array<Attachment>>([]);
  const [suggestions,setSuggestions] = useState<Array<string>>([]);

  useEffect(() => {
    setInput('');
  }, []);

  useEffect(() => {
    const lastUserMessage = [...messages].reverse().find(msg => msg.role === "user");

    const getHistorySuggestions = async () => {
      setSuggestions([]);
      try {
        const response = await fetch('/api/recommendations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ messages: lastUserMessage?.content }),
        });
    
        if (!response.ok) {
          throw new Error('Failed to fetch suggestions');
        }
    
        const { suggestions } = await response.json();
        setSuggestions(suggestions);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
      }
    }
    if(messages.length > 0) {
      getHistorySuggestions();
    }
    
  },[])
  
  const isArtifactVisible = useArtifactSelector((state) => state.isVisible);

  const getSuggestions = async () => {
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: input }),
      });
  
      if (!response.ok) {
        throw new Error('Failed to fetch suggestions');
      }
  
      const { suggestions } = await response.json();
      setSuggestions(suggestions);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  }

  return (
    <>
      <div className="flex flex-col min-w-0 h-dvh bg-background">
        <ChatHeader
          chatId={id}
          selectedModelId={selectedChatModel}
          selectedVisibilityType={selectedVisibilityType}
          isReadonly={isReadonly}
        />

        <div className={`md:p-6 p-4 h-[calc(100vh-70px)] overflow-auto ${messages.length === 0 && 'w-full lg:flex flex-col justify-center items-center'}`}>
          <Messages
            chatId={id}
            isLoading={isLoading}
            votes={votes}
            messages={messages}
            setMessages={setMessages}
            reload={reload}
            isReadonly={isReadonly}
            isArtifactVisible={isArtifactVisible}
            suggestions={suggestions}
            setInput={setInput}
          />

          {messages.length === 0 &&
            attachments.length === 0 &&
            uploadQueue.length === 0 && (
              <SuggestedActions setInput={setInput}/>
            )}
        </div>

        <div className='md:pb-6 pb-4 px-4 pt-2'>
          <form className="flex mx-auto gap-2 w-full max-w-[700px] flex-1">
            {!isReadonly && (
              <MultimodalInput
                chatId={id}
                input={input}
                setInput={setInput}
                handleSubmit={handleSubmit}
                isLoading={isLoading}
                stop={stop}
                attachments={attachments}
                setAttachments={setAttachments}
                messages={messages}
                setMessages={setMessages}
                append={append}
                uploadQueue={uploadQueue}
                setUploadQueue={setUploadQueue}
                setSuggestions={setSuggestions}
              />
            )}
          </form>
        </div>
      </div>

      <Artifact
        chatId={id}
        input={input}
        setInput={setInput}
        handleSubmit={handleSubmit}
        isLoading={isLoading}
        stop={stop}
        attachments={attachments}
        setAttachments={setAttachments}
        append={append}
        messages={messages}
        setMessages={setMessages}
        reload={reload}
        votes={votes}
        isReadonly={isReadonly}
      />
    </>
  );
}
