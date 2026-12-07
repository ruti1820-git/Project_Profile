import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../data/profile';
import { ChatState } from '../chatbot/chat-state';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly chat = inject(ChatState);

  readonly p = PROFILE;
  readonly stack = ['Angular', 'React', '.NET Core', 'Node.js', 'SQL Server'];
  readonly techCount = new Set(PROFILE.skills.flatMap((s) => s.list)).size;

  openChat() {
    this.chat.open.set(true);
  }
}
