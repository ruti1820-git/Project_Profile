import { Component, inject, signal } from '@angular/core';
import { PROFILE, Project } from '../../data/profile';
import { LangService } from '../../i18n/lang.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

@Component({
  selector: 'app-projects',
  imports: [RevealDirective, SpotlightDirective],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss'],
})
export class Projects {
  // To add or edit a project, update src/app/data/profile.ts
  readonly projects: Project[] = PROFILE.projects;
  readonly i18n = inject(LangService);

  private readonly open = signal<Set<string>>(new Set());

  isOpen(id: string) {
    return this.open().has(id);
  }

  toggle(id: string) {
    this.open.update((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
}
