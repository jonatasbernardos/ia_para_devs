# 🌿 Instituto Casa - Chatbot de Apoio Emocional

![Instituto Casa Banner](https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=1200&h=400)

O **Instituto Casa** é uma plataforma experimental de apoio emocional que utiliza Inteligência Artificial de ponta para oferecer uma escuta acolhedora, empática e humanizada. Este projeto demonstra a integração avançada do **Vercel AI SDK 6.0** com o ecossistema Google Gemini.

## ✨ Diferenciais

- **💬 UI Message Stream (v6)**: Implementação do protocolo mais moderno para streaming de mensagens, suportando blocos de texto, raciocínio (reasoning) e metadados em tempo real.
- **🛡️ Model Hub (Resiliência)**: Sistema de fallback automático que alterna entre modelos (`Gemini 2.0 Flash`, `1.5 Pro`, etc.) em caso de falha de cota ou erro de API.
- **🧠 Normalização de Mensagens**: Camada de backend que garante a compatibilidade entre estados locais e os requisitos estritos dos modelos generativos.
- **🎨 Design Acolhedor**: Interface focada no bem-estar, com interações suaves e tipografia otimizada.

## 🛠️ Stack Tecnológica

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **AI SDK**: [Vercel AI SDK 6.0](https://sdk.vercel.ai/)
- **Modelos**: [Google Gemini API](https://ai.google.dev/) (via `@ai-sdk/google`)
- **Estilização**: Tailwind CSS & Framer Motion
- **Tipografia**: Geist Sans / Outfit

## 🚀 Como Começar

### Pré-requisitos
- Node.js 18+
- Uma chave de API do [Google AI Studio](https://aistudio.google.com/)

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/jonatasbernardos/ia_para_devs.git
cd ia_para_devs
```

2. Instale as dependências:
```bash
pnpm install
```

3. Configure as variáveis de ambiente (`.env`):
```env
GOOGLE_GENERATIVE_API_KEY=sua_chave_aqui
```

4. Inicie o servidor de desenvolvimento:
```bash
pnpm dev
```

## 🏗️ Arquitetura

### Hub de Modelos (`src/lib/ai/model-hub.ts`)
Para garantir que a aplicação nunca pare, implementamos um `streamTextWithFallback`. Se um modelo atingir o limite de requisições ou falhar, o sistema tenta automaticamente o próximo da lista:
1. `gemini-2.0-flash` (Principal)
2. `gemini-1.5-flash-latest` (Fallback rápido)
3. `gemini-1.5-pro-latest` (Fallback inteligente)

### Rota de Chat (`src/app/api/chat/route.ts`)
A rota de API foi migrada para o protocolo `toUIMessageStreamResponse`, permitindo que o frontend receba partes granulares da mensagem, incluindo avisos de erro renderizáveis dentro do chat.

## ⚖️ Aviso Legal
Esta ferramenta é um **apoio emocional complementar** e não substitui o acompanhamento psicológico ou psiquiátrico profissional. Em caso de crise, procure o CVV (188) ou serviços de emergência.

---
Desenvolvido com ❤️ para o **Instituto Casa**.
# ia_para_devs
