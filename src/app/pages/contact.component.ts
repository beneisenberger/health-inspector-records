import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService } from '../data.service';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  template: `
    <h1>Contact</h1>
    <p>Get in touch about any of our artists, releases, or an order you've placed. We're also open for submissions — send us a link to your music.</p>
    @if (sent()) {
      <p>Thanks — message sent.</p>
    } @else {
      <form class="form" (ngSubmit)="submit()">
        <label>Name <input name="name" [(ngModel)]="name" required /></label>
        <label>Email <input name="email" type="email" [(ngModel)]="email" required /></label>
        <label>Message <textarea name="message" rows="6" [(ngModel)]="message" required></textarea></label>
        <button class="btn" type="submit" [disabled]="busy()">Send</button>
        @if (error()) { <p class="error">{{ error() }}</p> }
      </form>
    }
  `
})
export class ContactComponent {
  private data = inject(DataService);
  name = '';
  email = '';
  message = '';
  busy = signal(false);
  sent = signal(false);
  error = signal('');

  async submit() {
    if (!this.name || !this.email || !this.message) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await this.data.sendMessage({ name: this.name, email: this.email, message: this.message });
      this.sent.set(true);
    } catch (e: any) {
      this.error.set(e.message ?? 'Could not send message.');
    } finally {
      this.busy.set(false);
    }
  }
}
