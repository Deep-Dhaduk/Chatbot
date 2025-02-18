'use client';

import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ChatRequestOptions, CreateMessage, Message } from 'ai';
import { memo } from 'react';

interface SuggestedActionsProps {
  chatId: string;
  append: (
    message: Message | CreateMessage,
    chatRequestOptions?: ChatRequestOptions,
  ) => Promise<string | null | undefined>;
  setInput:(value: string) => void;
}

function PureSuggestedActions({ chatId, append,setInput }: SuggestedActionsProps) {
  const suggestedActions = [
    {
      title: 'What are the key considerations when evaluating a franchise opportunity?',
      action: 'What are the key considerations when evaluating a franchise opportunity?',
    },
    {
      title: 'How do I develop an effective franchise marketing strategy?',
      action: `How do I develop an effective franchise marketing strategy?`,
    },
    {
      title: 'What are common challenges in franchise operations?',
      action: `What are common challenges in franchise operations?`,
    },
    {
      title: 'Can you explain franchise territory mapping?',
      action: 'Can you explain franchise territory mapping?',
    },
    {
      title: 'What are the latest trends in franchise development?',
      action: 'What are the latest trends in franchise development?',
    },
  ];

  return (
    <div className='w-full max-w-[700px] mx-auto'>
      <h4 className='text-center text-neutral-900 text-sm font-medium my-4'>Try asking about:</h4>
      <div className="grid sm:grid-cols-1 gap-4 w-full">
        {suggestedActions.map((suggestedAction, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.05 * index }}
            key={`suggested-action-${suggestedAction.title}-${index}`}
            // className={index > 1 ? 'hidden sm:block' : 'block'}
          >
            <Button
              variant="ghost"
              onClick={async () => {
                setInput(suggestedAction.action);
                // window.history.replaceState({}, '', `/chat/${chatId}`);

                // append({
                //   role: 'user',
                //   content: suggestedAction.action,
                // });
              }}
              className="text-left border border-neutral-200 rounded-xl p-4 text-sm text-neutral-900 w-full justify-start h-auto whitespace-normal"
            >
              {suggestedAction.title}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export const SuggestedActions = memo(PureSuggestedActions, () => true);
