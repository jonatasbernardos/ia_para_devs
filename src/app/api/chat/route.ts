import { convertToModelMessages } from 'ai';
import { systemPrompt } from '@/lib/prompt';
import { streamTextWithFallback } from '@/lib/ai/model-hub';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('--- PAYLOAD RECEBIDO ---', JSON.stringify(body, null, 2));
    
    const messages = body.messages || (body.message ? [body.message] : []);
    
    if (!messages || messages.length === 0) {
      console.warn("Nenhuma mensagem válida encontrada no payload.");
      return new Response(JSON.stringify({ error: "No messages" }), { status: 400 });
    }

    // Normaliza mensagens para garantir estrutura de 'parts' exigida pelo SDK 6
    const normalizedMessages = (messages || []).map((m: any) => ({
      ...m,
      parts: m.parts || (m.content ? [{ type: 'text', text: m.content }] : [])
    }));

    console.log(`[API] Convertendo ${normalizedMessages.length} mensagens.`);
    const modelMessages = await convertToModelMessages(normalizedMessages);
    
    const result = await streamTextWithFallback({
      messages: modelMessages,
      system: systemPrompt,
      temperature: 0.7
    });

    // Retorna a resposta oficial do AI SDK 6 para fluxos de UI Message Stream
    return (result as any).toUIMessageStreamResponse();

  } catch (error: any) {
    console.error('Erro na API Chat:', error);
    
    // Retorno de emergência em JSON caso o streaming nem sequer tenha começado
    return new Response(
      JSON.stringify({ 
        error: 'Erro no servidor de IA', 
        details: error.message || String(error) 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
