import { Component, ElementRef, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { PROFILE } from '../../data/profile';
import { LangService } from '../../i18n/lang.service';
import { EmailService } from '../../shared/email.service';
import { ChatState } from './chat-state';
import { ChatService, ChatTurn } from './chat.service';
import { detectLang, greeting } from './cv-brain';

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
  private readonly mailer = inject(EmailService);
  readonly state = inject(ChatState);
  readonly i18n = inject(LangService);

  private readonly scroller = viewChild<ElementRef<HTMLElement>>('scroller');
  private readonly input = viewChild<ElementRef<HTMLTextAreaElement>>('inputEl');

  readonly p = PROFILE;
  readonly messages = signal<Message[]>([]);
  readonly suggestions = signal<string[]>([]);
  readonly typing = signal(false);
  draft = '';

  /** "Leave Rut a message" form */
  readonly formOpen = signal(false);
  readonly formStatus = signal<'idle' | 'sending' | 'error'>('idle');
  lead = { name: '', contact: '', message: '' };

  constructor() {
    // greet in the site language (and re-greet when the language changes, if the chat hasn't started)
    effect(() => {
      this.i18n.lang();
      untracked(() => {
        if (this.messages().length <= 1) this.reset();
      });
    });

    // scroll to the newest message
    effect(() => {
      this.messages();
      this.typing();
      this.formOpen();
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

  reset() {
    const g = greeting(this.i18n.lang());
    this.messages.set([this.toMessage('assistant', g.text)]);
    this.suggestions.set(g.suggestions);
    this.formOpen.set(false);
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
    this.formOpen.set(false);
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

  /* ---------------- Leave a message ---------------- */

  openForm() {
    this.formStatus.set('idle');
    this.formOpen.set(true);
  }

  async sendLead(form: NgForm) {
    if (form.invalid || this.formStatus() === 'sending') return;
    this.formStatus.set('sending');

    const transcript = this.messages()
      .slice(1)
      .slice(-12)
      .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content}`)
      .join('\n\n');

    const contact = this.lead.contact.trim();
    const isEmail = /\S+@\S+\.\S+/.test(contact);

    try {
      await this.mailer.send({
        name: this.lead.name.trim(),
        email: isEmail ? contact : '',
        subject: 'New lead from your website chatbot 💬',
        message:
          `Name: ${this.lead.name.trim()}\nContact: ${contact}\n\nMessage:\n${this.lead.message.trim() || '(no message)'}` +
          (transcript ? `\n\n— Chat conversation —\n${transcript}` : ''),
      });
      this.formOpen.set(false);
      this.formStatus.set('idle');
      this.lead = { name: '', contact: '', message: '' };
      form.resetForm();
      this.messages.update((m) => [...m, this.toMessage('assistant', this.i18n.t('botFormSent'))]);
    } catch (err) {
      console.error('EmailJS error:', err);
      this.formStatus.set('error');
    }
  }

  private toMessage(role: Message['role'], content: string): Message {
    return { role, content, html: format(content), dir: detectLang(content) === 'he' ? 'rtl' : 'ltr' };
  }
}
