import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { PROFILE } from '../../data/profile';

// EmailJS settings (public keys — safe to keep in the browser)
const EMAILJS = {
  serviceId: 'service_75iw4ri',
  templateId: 'template_zm2qx7u',
  publicKey: '9uSgwOin1JSNiJMRR',
};

@Component({
  selector: 'app-contact',
  imports: [FormsModule, FontAwesomeModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss'],
})
export class Contact {
  readonly p = PROFILE;
  readonly faGithub = faGithub;
  readonly faLinkedin = faLinkedin;

  readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  formData = { name: '', email: '', subject: '', message: '' };

  async sendEmail(form: NgForm) {
    if (form.invalid || this.status() === 'sending') return;
    this.status.set('sending');

    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          name: this.formData.name,
          email: this.formData.email,
          title: this.formData.subject,
          message: this.formData.message,
        },
        { publicKey: EMAILJS.publicKey },
      );
      this.status.set('sent');
      form.resetForm();
    } catch (error) {
      console.error('EmailJS error:', error);
      this.status.set('error');
    }
  }
}
