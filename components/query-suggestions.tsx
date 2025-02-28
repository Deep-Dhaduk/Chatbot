import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';

interface QuerySuggestionsProps {
    setInput: (value: string) => void;
    suggestions: string[];
}

const QuerySuggestions = ({ setInput, suggestions }: QuerySuggestionsProps) => {
    return (
        <div className='w-full max-w-[700px] mx-auto'>
            {suggestions.length > 0 && <h4 className='text-neutral-900 text-sm font-bold mb-4'>People also ask</h4>}
            <div className="grid sm:grid-cols-1 gap-4 w-full">
                {suggestions?.map((suggestion, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ delay: 0.05 * index }}
                        key={`suggested-action-${suggestion}-${index}`}
                    >
                        <Button
                            variant="ghost"
                            onClick={async () => {
                                setInput(suggestion);
                            }}
                            style={{ wordBreak: 'break-word' }}
                            className="text-left border border-neutral-200 rounded-xl p-3 text-sm text-neutral-900 w-full justify-start h-auto whitespace-normal"
                        >
                            {suggestion}
                        </Button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default QuerySuggestions;