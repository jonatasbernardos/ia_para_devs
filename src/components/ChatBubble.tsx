import { UIMessage } from '@ai-sdk/react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ChatBubbleProps {
  message: any;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex w-full mt-4 space-x-3 max-w-3xl",
        isUser ? "ml-auto justify-end" : "justify-start"
      )}
    >
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center border border-emerald-200">
          <span className="text-emerald-700 text-xs font-bold">PC</span>
        </div>
      )}
      
      <div
        className={cn(
          "px-4 py-3 rounded-2xl max-w-[85%] text-[15px] leading-relaxed",
          isUser 
            ? "bg-emerald-600 text-white rounded-br-sm" 
            : "bg-white text-gray-800 border border-gray-100 shadow-sm rounded-bl-sm"
        )}
      >
        {message.parts && message.parts.map((p: any, partIdx: number) => {
          if (p.type === 'error') {
            return (
              <div key={partIdx} className="bg-red-50 border border-red-100 p-3 rounded-xl text-red-600 text-xs flex items-center gap-2 my-2">
                <span className="font-bold">Erro:</span> {p.errorText || 'Ocorreu um erro na comunicação com a IA.'}
              </div>
            );
          }
          if (p.type !== 'text' && p.type !== 'reasoning') return null;
          const textContent = p.text || '';
          
          return (
            <div key={partIdx}>
              {textContent.split('\n').map((line: string, i: number) => {
                if (line === '') return <br key={i} />;
                
                const formatParts = line.split(/(\*\*.*?\*\*)/g);
                return (
                  <p key={i} className={cn(!isUser && "mb-2 last:mb-0")}>
                    {formatParts.map((formatPart: string, j: number) => {
                      if (formatPart.startsWith('**') && formatPart.endsWith('**')) {
                        return <strong key={j} className="font-semibold">{formatPart.slice(2, -2)}</strong>;
                      }
                      return formatPart;
                    })}
                  </p>
                );
              })}
            </div>
          );
        })}
        {/* Helper for older versions or manually created messages that still use content */}
        {!message.parts && message.content && message.content.split('\n').map((line: string, i: number) => {
          if (line === '') return <br key={i} />;
          
          const parts = line.split(/(\*\*.*?\*\*)/g);
          return (
            <p key={i} className={cn(!isUser && "mb-2 last:mb-0")}>
              {parts.map((part: string, j: number) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                  return <strong key={j} className="font-semibold">{part.slice(2, -2)}</strong>;
                }
                return part;
              })}
            </p>
          );
        })}
      </div>
    </motion.div>
  );
}
