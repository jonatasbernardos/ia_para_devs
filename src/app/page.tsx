'use client';

import { useEffect, useRef, useState, FormEvent } from 'react';
import { useChat } from '@ai-sdk/react';
import { useChatStore } from '@/store/chatStore';
import { DisclaimerBanner } from '@/components/DisclaimerBanner';
import { ChatBubble } from '@/components/ChatBubble';
import { QuickSuggestions } from '@/components/QuickSuggestions';
import { Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatPage() {
  const { savedMessages, setSavedMessages } = useChatStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  const [localInput, setLocalInput] = useState('');

  const chatConfig: any = { initialMessages: savedMessages };
  const chatState: any = useChat(chatConfig);
  const {
    messages,
    status,
    sendMessage,
    setMessages
  } = chatState;

  const isLoading = status === 'streaming' || status === 'submitted';

  useEffect(() => {
    if (messages && messages.length > 0) {
      setSavedMessages(messages);
    }
  }, [messages, setSavedMessages]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const onQuickSuggestion = (text: string) => {
    sendMessage({
      role: 'user',
      content: text,
    });
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage({ role: 'user', content: localInput });
    setLocalInput('');
  };

  return (
    <div className="flex flex-col h-screen bg-[#FAF9F6]">
      <DisclaimerBanner />

      <main className="flex-1 overflow-y-auto px-4 pt-20 pb-24 w-full flex justify-center">
        <div className="w-full max-w-3xl flex flex-col">

          {(!messages || messages.length === 0) ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center mt-12 mb-8">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl font-semibold">PC</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Instituto Casa - Apoio</h1>
              <p className="text-gray-500 max-w-md mx-auto mb-8">
                Um espaço seguro para você expressar seus sentimentos e organizar seus pensamentos. Como posso te ajudar hoje?
              </p>
              <QuickSuggestions onSelect={onQuickSuggestion} />
            </div>
          ) : (
            <div className="flex flex-col flex-1">
              {(messages || []).map((m: any) => (
                <ChatBubble key={m.id} message={m} />
              ))}

              {isLoading && messages && messages.length > 0 && messages[messages.length - 1]?.role === 'user' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex space-x-2 mt-4 ml-2"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center border border-emerald-200">
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                  </div>
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm border border-gray-100 text-sm text-gray-500 flex items-center shadow-sm">
                    Digitando...
                  </div>
                </motion.div>
              )}
            </div>
          )}

          <div ref={bottomRef} className="h-4" />
        </div>
      </main>

      {/* Input Form Area */}
      <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t border-gray-100 px-4 py-4 sm:p-5">
        <div className="max-w-3xl mx-auto">
          <form
            onSubmit={handleFormSubmit}
            className="flex items-end gap-2 bg-white rounded-2xl border border-gray-200 shadow-sm focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all p-1"
          >
            <textarea
              className="w-full max-h-32 min-h-[48px] bg-transparent border-0 focus:ring-0 resize-none py-3 px-4 text-[15px] outline-none"
              placeholder="Escreva sua mensagem aqui..."
              value={localInput}
              onChange={(e) => setLocalInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (localInput?.trim() && !isLoading) {
                    sendMessage({ role: 'user', content: localInput });
                    setLocalInput('');
                  }
                }
              }}
              rows={1}
            />
            <button
              type="submit"
              disabled={isLoading || !localInput?.trim()}
              className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl mb-1 mr-1 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-colors flex-shrink-0 flex items-center justify-center h-[42px] w-[42px]"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </form>
          <div className="text-center mt-2">
            <span className="text-[10px] text-gray-400">
              Instituto Casa - Suas interações são confidenciais no seu dispositivo.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
