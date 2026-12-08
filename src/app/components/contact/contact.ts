import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { PROFILE } from '../../data/profile';
import { LangService } from '../../i18n/lang.service';
import { EmailService } from '../../shared/email.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, FontAwesomeModule, RevealDirective, SpotlightDirective],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss'],
})
export class Contact {
  private readonly email = inject(EmailService);
  readonly i18n = inject(LangService);
  readonly p = PROFILE;
  readonly faGithub = faGithub;
  readonly faLinkedin = faLinkedin;

  readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  formData = { name: '', email: '', subject: '', message: '' };

  async sendEmail(form: NgForm) {
    if (form.invalid || this.status() === 'sending') return;
    this.status.set('sending');

    try {
      await this.email.send(this.formData);
      this.status.set('sent');
      form.resetForm();
    } catch (error) {
      console.error('EmailJS error:', error);
      this.status.set('error');
    }
  }
}
