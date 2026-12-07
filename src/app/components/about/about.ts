import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrls: ['./about.scss'],
})
export class About {
  // All content comes from src/app/data/profile.ts
  readonly p = PROFILE;
}
