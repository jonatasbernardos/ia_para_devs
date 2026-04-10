import { google } from '@ai-sdk/google';
import { streamText, ModelMessage } from 'ai';

/**
 * Hub de Modelos do Instituto Casa
 * 
 * Lista de modelos Gemini em ordem de preferência (do mais moderno/capaz para o mais resiliente).
 */
export const RELIABLE_MODELS = [
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-1.5-flash-latest',
  'gemini-1.5-pro-latest'
];

interface FallbackOptions {
  messages: ModelMessage[];
  system?: string;
  temperature?: number;
  onFinish?: (event: { text: string }) => void;
}

/**
 * Tenta gerar uma stream de texto percorrendo a lista de modelos confiáveis
 * até que um responda com sucesso.
 */
export async function streamTextWithFallback({
  messages,
  system,
  temperature = 0.7,
  onFinish
}: FallbackOptions) {
  let lastError: any = null;

  for (const modelId of RELIABLE_MODELS) {
    try {
      console.log(`[ModelHub] Tentando modelo: ${modelId}`);
      
      const result = streamText({
        model: google(modelId),
        system,
        messages,
        temperature,
        experimental_telemetry: {
          isEnabled: true,
          functionId: `chat-${modelId}`,
        },
        onFinish: (ev) => {
          console.log(`[ModelHub] Sucesso com modelo: ${modelId}`);
          if (onFinish) onFinish(ev);
        }
      });

      // Verificação rápida: vamos aguardar apenas a inicialização do fluxo.
      // Em alguns casos de erro imediato (como 429), o SDK pode lançar erro aqui.
      return result;
      
    } catch (err: any) {
      lastError = err;
      
      // Se for erro de quota (429), esperamos um pouco antes de tentar o próximo modelo
      if (err?.statusCode === 429 || err?.message?.includes('429')) {
        console.warn(`[ModelHub] Quota excedida para ${modelId}. Aguardando 2s...`);
        await new Promise(resolve => setTimeout(resolve, 2000));
      } else {
        console.error(`[ModelHub] Falha com ${modelId}:`, err.message || err);
      }
      continue; 
    }
  }

  throw new Error(
    `Todos os modelos no Hub falharam. Último erro: ${lastError?.message || 'Erro desconhecido'}`
  );
}
