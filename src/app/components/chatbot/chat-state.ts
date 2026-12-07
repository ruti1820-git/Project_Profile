import { Injectable, signal } from '@angular/core';

/** Shared open/closed state so any page can open the assistant. */
@Injectable({ providedIn: 'root' })
export class ChatState {
  readonly open = signal(false);
}
