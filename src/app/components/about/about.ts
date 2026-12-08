import { Component, inject } from '@angular/core';
import { PROFILE } from '../../data/profile';
import { LangService } from '../../i18n/lang.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

@Component({
  selector: 'app-about',
  imports: [RevealDirective, SpotlightDirective],
  templateUrl: './about.html',
  styleUrls: ['./about.scss'],
})
export class About {
  // All content comes from src/app/data/profile.ts
  readonly p = PROFILE;
  readonly i18n = inject(LangService);
}
