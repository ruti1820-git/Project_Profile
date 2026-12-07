import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';

// EmailJS settings (public keys — safe to keep in the browser)
const EMAILJS = {
  serviceId: 'service_75iw4ri',
  templateId: 'template_zm2qx7u',
  publicKey: '9uSgwOin1JSNiJMRR',
};

export interface EmailMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Sends messages to Rut's inbox through EmailJS (used by the contact page and the chatbot). */
@Injectable({ providedIn: 'root' })
export class EmailService {
  async send(msg: EmailMessage): Promise<void> {
    await emailjs.send(
      EMAILJS.serviceId,
      EMAILJS.templateId,
      { name: msg.name, email: msg.email, title: msg.subject, message: msg.message },
      { publicKey: EMAILJS.publicKey },
    );
  }
}
