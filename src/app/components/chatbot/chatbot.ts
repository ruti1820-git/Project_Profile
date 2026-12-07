import { Component, ElementRef, effect, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PROFILE } from '../../data/profile';
import { ChatState } from './chat-state';
import { ChatService, ChatTurn } from './chat.service';
import { detectLang, greeting, Lang } from './cv-brain';

interface Message extends ChatTurn {
  html: string;
  dir: 'rtl' | 'ltr';
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Very small, safe formatter: escapes HTML, then adds **bold**, links and e-mail links. */
function format(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
    .replace(/(^|[\s(])([\w.+-]+@[\w-]+\.[\w.-]+)/g, '$1<a href="mailto:$2">$2</a>');
}

@Component({
  selector: 'app-chatbot',
  imports: [FormsModule],
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.scss',
})
export class Chatbot {
  private readonly chat = inject(ChatService);
  readonly state = inject(ChatState);

  private readonly scroller = viewChild<ElementRef<HTMLElement>>('scroller');
  private readonly input = viewChild<ElementRef<HTMLTextAreaElement>>('inputEl');

  readonly p = PROFILE;
  readonly lang = signal<Lang>('en');
  readonly messages = signal<Message[]>([]);
  readonly suggestions = signal<string[]>([]);
  readonly typing = signal(false);
  draft = '';

  constructor() {
    this.reset();

    // scroll to the newest message
    effect(() => {
      this.messages();
      this.typing();
      queueMicrotask(() => {
        const el = this.scroller()?.nativeElement;
        if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
      });
    });

    // focus the input when the panel opens
    effect(() => {
      if (this.state.open()) setTimeout(() => this.input()?.nativeElement.focus(), 250);
    });
  }

  dirOf(text: string): 'rtl' | 'ltr' {
    return detectLang(text) === 'he' ? 'rtl' : 'ltr';
  }

  toggle() {
    this.state.open.update((v) => !v);
  }

  switchLang() {
    this.lang.set(this.lang() === 'he' ? 'en' : 'he');
    this.reset();
  }

  reset() {
    const g = greeting(this.lang());
    this.messages.set([this.toMessage('assistant', g.text)]);
    this.suggestions.set(g.suggestions);
  }

  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
    if (event.key === 'Escape') this.state.open.set(false);
  }

  async send(text = this.draft) {
    const question = text.trim().slice(0, 600);
    if (!question || this.typing()) return;

    this.draft = '';
    this.suggestions.set([]);
    const history: ChatTurn[] = this.messages().map(({ role, content }) => ({ role, content }));
    this.messages.update((m) => [...m, this.toMessage('user', question)]);
    this.typing.set(true);

    try {
      const reply = await this.chat.ask(question, history.slice(1)); // skip the greeting
      this.messages.update((m) => [...m, this.toMessage('assistant', reply.text)]);
      this.suggestions.set(reply.suggestions);
    } finally {
      this.typing.set(false);
    }
  }

  private toMessage(role: Message['role'], content: string): Message {
    return { role, content, html: format(content), dir: detectLang(content) === 'he' ? 'rtl' : 'ltr' };
  }
}
