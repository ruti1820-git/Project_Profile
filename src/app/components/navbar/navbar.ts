import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LangService } from '../../i18n/lang.service';
import { StringKey } from '../../i18n/strings';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})
export class NavbarComponent {
  readonly i18n = inject(LangService);

  readonly links: { path: string; key: StringKey }[] = [
    { path: '/home', key: 'navHome' },
    { path: '/about', key: 'navAbout' },
    { path: '/projects', key: 'navProjects' },
    { path: '/contact', key: 'navContact' },
  ];

  readonly open = signal(false);
  readonly scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 10);
  }

  close() {
    this.open.set(false);
  }
}
