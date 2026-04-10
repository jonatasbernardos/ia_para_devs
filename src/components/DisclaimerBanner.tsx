import { AlertTriangle } from 'lucide-react';

export function DisclaimerBanner() {
  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 sm:px-6 z-10 w-full fixed top-0 flex items-center justify-center space-x-3 shadow-sm">
      <AlertTriangle className="text-amber-500 w-5 h-5 flex-shrink-0" />
      <p className="text-amber-800 text-xs sm:text-sm font-medium text-center">
        Esta ferramenta é um apoio emocional complementar e <strong className="font-semibold">não substitui acompanhamento psicológico profissional</strong>.
      </p>
    </div>
  );
}
