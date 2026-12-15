import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formsEnabled, sendForm } from '../core/web3forms';
import { Faq } from '../ui/faq';
import { Icon } from '../ui/icon';
import { IconName } from '../ui/icons';

@Component({
  selector: 'app-contact',
  imports: [Faq, Icon, RouterLink],
  template: `
    <section class="section">
      <div class="wrap">
        <div class="rails roomy">
          <div class="card flex flex-col justify-between gap-10 px-5 py-8 sm:p-9 lg:flex-row">
            <div class="lg:max-w-[460px]">
              <h1 class="h-page">How can we help?</h1>
              <p class="mt-5">
                Ask a question, get support, or tell us where you want to build. We reply by email.
              </p>
              <ul class="mt-8 space-y-4">
                @for (item of reasons; track item.text) {
                  <li class="flex items-center gap-4">
                    <span class="icon-box"><app-icon [name]="item.icon" /></span>{{ item.text }}
                  </li>
                }
              </ul>
            </div>

            <div class="w-full lg:max-w-[561px]">
              @if (state() === 'sent') {
                <div
                  class="flex h-full flex-col items-center justify-center py-10 text-center"
                  role="status"
                >
                  <app-icon name="check" class="size-12 text-violet" />
                  <h2 class="mt-5 text-2xl font-medium">Message sent</h2>
                  <p class="mt-2">Thank you. We will reply to the email address you gave.</p>
                </div>
              } @else {
                <form class="grid gap-5 sm:grid-cols-2" (submit)="submit($event)">
                  <input type="checkbox" name="botcheck" class="hidden" tabindex="-1" aria-hidden="true" />
                  <div>
                    <label for="name" class="mb-2 block text-cloud">Full name</label>
                    <input id="name" name="name" class="field" autocomplete="name" maxlength="100" required />
                  </div>
                  <div>
                    <label for="email" class="mb-2 block text-cloud">Email</label>
                    <input id="email" name="email" type="email" class="field" autocomplete="email" required />
                  </div>
                  <div>
                    <label for="topic" class="mb-2 block text-cloud">What is this about?</label>
                    <select id="topic" name="topic" class="field h-[50px]" required>
                      <option value="">Choose one</option>
                      @for (topic of topics; track topic) {
                        <option>{{ topic }}</option>
                      }
                    </select>
                  </div>
                  <div>
                    <label for="area" class="mb-2 block text-cloud"
                      >Town or area <span class="text-cloud/60">(optional)</span></label
                    >
                    <input id="area" name="area" class="field" maxlength="100" />
                  </div>
                  <div class="sm:col-span-2">
                    <label for="message" class="mb-2 block text-cloud">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      class="field"
                      maxlength="5000"
                      aria-describedby="message-note"
                      required
                    ></textarea>
                    <p id="message-note" class="mt-2 text-sm text-cloud/60">
                      Please do not send bank details, ID numbers or land documents here.
                    </p>
                  </div>
                  <div class="sm:col-span-2">
                    @if (!enabled) {
                      <p class="mb-4 text-lilac">This form is not open yet. Please check back soon.</p>
                    } @else if (state() === 'failed') {
                      <p class="mb-4 text-red-300" role="alert">
                        Your message was not sent. Please check your connection and try again.
                      </p>
                    }
                    <button
                      class="btn btn-primary w-full"
                      [disabled]="!enabled || state() === 'sending'"
                    >
                      {{ state() === 'sending' ? 'Sending…' : 'Send message' }}
                    </button>
                    <p class="mt-3 text-sm text-cloud/60">
                      We use your details only to reply. See our
                      <a routerLink="/privacy" class="text-link">privacy page</a>.
                    </p>
                  </div>
                </form>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
    <app-faq />
  `,
})
export class Contact {
  protected readonly enabled = formsEnabled;
  protected readonly state = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  protected readonly topics = [
    'I want to build a home',
    'Support with my account or project',
    'I am a vendor or contractor',
    'I am an advocate, engineer or architect',
    'Privacy request',
    'Something else',
  ];
  protected readonly reasons: { icon: IconName; text: string }[] = [
    { icon: 'map', text: 'Tell us where you want to build' },
    { icon: 'message', text: 'Get help with your account or project' },
    { icon: 'hammer', text: 'Join as a vendor or professional' },
  ];

  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    this.state.set('sending');
    try {
      await sendForm(form, `Website enquiry: ${new FormData(form).get('topic')}`);
      this.state.set('sent');
    } catch {
      this.state.set('failed');
    }
  }
}
