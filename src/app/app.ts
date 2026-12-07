import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { Chatbot } from './components/chatbot/chatbot';
import { LangService } from './i18n/lang.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, Chatbot],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly i18n = inject(LangService);
  protected readonly year = new Date().getFullYear();
}
