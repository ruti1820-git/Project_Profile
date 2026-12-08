import { Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../data/profile';
import { LangService } from '../../i18n/lang.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';
import { ChatState } from '../chatbot/chat-state';

@Component({
  selector: 'app-home',
  imports: [RouterLink, RevealDirective, SpotlightDirective],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly chat = inject(ChatState);
  readonly i18n = inject(LangService);

  readonly p = PROFILE;
  readonly job = PROFILE.jobs[0];
  readonly edu = PROFILE.education[0];
  readonly jobStack = ['Angular', '.NET Core', 'C#', 'Oracle', 'Git/TFS'];

  private readonly techs = [
    'Angular', 'React', 'TypeScript', '.NET Core', 'C#', 'Node.js', 'SQL Server', 'Oracle',
    'MongoDB', 'Redis', 'Java', 'Python', 'Spring Boot', 'Azure', 'AWS', 'Git',
  ];
  readonly techList = this.techs.join(', ');
  /** doubled so the marquee loops seamlessly */
  readonly marquee = [...this.techs, ...this.techs];

  /** typing effect for the role line */
  readonly typed = signal('');
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      const roles = this.i18n.pick(PROFILE.roles, PROFILE.rolesHe);
      clearTimeout(this.timer);
      this.typed.set('');
      this.type(roles, 0, 0, false);
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  private type(roles: string[], index: number, chars: number, deleting: boolean) {
    const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      this.typed.set(roles[0]);
      return;
    }
    const word = roles[index % roles.length];
    const next = deleting ? chars - 1 : chars + 1;
    this.typed.set(word.slice(0, next));

    let delay = deleting ? 32 : 70;
    let nextIndex = index;
    let nextDeleting = deleting;
    if (!deleting && next === word.length) {
      delay = 2400;
      nextDeleting = true;
    } else if (deleting && next === 0) {
      delay = 380;
      nextDeleting = false;
      nextIndex = index + 1;
    }
    this.timer = setTimeout(() => this.type(roles, nextIndex, next, nextDeleting), delay);
  }

  openChat() {
    this.chat.open.set(true);
  }
}
