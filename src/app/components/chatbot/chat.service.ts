import { Injectable } from '@angular/core';
import { answer, BotReply, detectLang } from './cv-brain';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

/**
 * Optional AI mode.
 * If the site is deployed on Vercel with the ANTHROPIC_API_KEY environment variable set,
 * questions go to /api/chat (see api/chat.ts) and an AI model answers from the CV.
 * Otherwise — or if the AI call fails for any reason — the local CV brain answers.
 * Set AI_ENABLED to false to always use the local brain.
 */
const AI_ENABLED = true;
const AI_ENDPOINT = '/api/chat';
const AI_TIMEOUT_MS = 15000;

@Injectable({ providedIn: 'root' })
export class ChatService {
  private aiAvailable: boolean | null = AI_ENABLED ? null : false;

  async ask(question: string, history: ChatTurn[]): Promise<BotReply> {
    if (this.aiAvailable !== false) {
      const ai = await this.askAi(question, history);
      if (ai) {
        if (this.aiAvailable === null) console.info('[chatbot] AI mode is on');
        this.aiAvailable = true;
        return { text: ai, suggestions: [] };
      }
      if (this.aiAvailable === null) console.info('[chatbot] AI mode unavailable — using the local CV brain');
      this.aiAvailable = false; // don't keep trying on every message
    }
    // small delay so the reply feels natural
    await new Promise((r) => setTimeout(r, 350 + Math.random() * 350));
    return answer(question);
  }

  private async askAi(question: string, history: ChatTurn[]): Promise<string | null> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);
    try {
      const res = await fetch(AI_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...history.slice(-8), { role: 'user', content: question }],
          lang: detectLang(question),
        }),
        signal: controller.signal,
      });
      if (!res.ok || !res.headers.get('content-type')?.includes('application/json')) {
        console.info('[chatbot] AI endpoint answered', res.status);
        return null;
      }
      const data = (await res.json()) as { reply?: string };
      return typeof data.reply === 'string' && data.reply.trim() ? data.reply.trim() : null;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }
}
