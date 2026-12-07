import { Component } from '@angular/core';
import { PROFILE, Project } from '../../data/profile';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss'],
})
export class Projects {
  // To add or edit a project, update src/app/data/profile.ts
  readonly projects: Project[] = PROFILE.projects;
}
