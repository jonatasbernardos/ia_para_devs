import { motion } from 'framer-motion';

interface QuickSuggestionsProps {
  onSelect: (text: string) => void;
}

const SUGGESTIONS = [
  "Estou me sentindo ansioso",
  "Preciso organizar meus pensamentos",
  "Tive um dia difícil",
  "Não sei o que estou sentindo"
];

export function QuickSuggestions({ onSelect }: QuickSuggestionsProps) {
  return (
    <div className="flex flex-col gap-3 w-full max-w-2xl mx-auto items-center mt-6">
      <p className="text-gray-500 text-sm font-medium mb-2">Sobre o que gostaria de refletir?</p>
      <div className="flex flex-wrap justify-center gap-2">
        {SUGGESTIONS.map((suggestion, index) => (
          <motion.button
            key={suggestion}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            onClick={() => onSelect(suggestion)}
            className="px-4 py-2 bg-white/70 backdrop-blur-sm border border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50 text-emerald-800 text-sm rounded-full shadow-sm transition-all duration-200 ease-in-out font-medium"
          >
            {suggestion}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
