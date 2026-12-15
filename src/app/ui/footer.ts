import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formsEnabled, sendForm } from '../core/web3forms';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="wrap">
      <div class="rails py-14 md:py-20">
        <div class="card overflow-hidden px-4 pt-8 sm:px-8 md:px-10 md:pt-10">
          <div class="flex flex-col justify-between gap-10 lg:flex-row">
            <div class="max-w-[340px]">
              <h2 class="text-[25px] font-medium">Stay updated</h2>
              <p class="mt-3">An occasional email when new guides or areas open. Nothing else.</p>
              @if (state() === 'sent') {
                <p class="mt-5 font-medium text-lilac" role="status">
                  Thank you. You are on the list.
                </p>
              } @else {
                <form class="mt-5" (submit)="subscribe($event)">
                  <input type="checkbox" name="botcheck" class="hidden" tabindex="-1" aria-hidden="true" />
                  <div class="relative">
                    <label for="updates-email" class="sr-only">Email address</label>
                    <input
                      id="updates-email"
                      class="field h-[58px] !pr-24 text-sm"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      autocomplete="email"
                      required
                    />
                    <button
                      class="btn btn-light !absolute top-[7px] right-[7px] h-11"
                      [disabled]="!enabled || state() === 'sending'"
                    >
                      Join
                    </button>
                  </div>
                  @if (!enabled) {
                    <p class="mt-2 text-sm text-cloud/70">Sign-up opens soon.</p>
                  } @else if (state() === 'failed') {
                    <p class="mt-2 text-sm text-red-300" role="alert">
                      That did not go through. Please try again.
                    </p>
                  }
                  <p class="mt-2 text-xs text-cloud/60">
                    See our <a routerLink="/privacy" class="text-link">privacy page</a>.
                  </p>
                </form>
              }
            </div>

            <nav aria-label="Footer" class="grid grid-cols-2 gap-10 sm:gap-20">
              @for (group of groups; track group.title) {
                <div>
                  <h2 class="text-lg font-medium">{{ group.title }}</h2>
                  <ul class="mt-4 flex flex-col gap-2.5">
                    @for (link of group.links; track link.path) {
                      <li>
                        <a [routerLink]="link.path" class="transition-colors hover:text-cloud">{{
                          link.label
                        }}</a>
                      </li>
                    }
                  </ul>
                </div>
              }
            </nav>
          </div>

          <p class="mt-10 border-t border-line/50 pt-6 text-sm text-cloud/70">
            © {{ year }} BuildWithout. We are not a developer, broker or fund manager, and nothing on
            this site is legal, financial or property advice.
          </p>
          <img
            src="/img/logo.svg"
            alt=""
            loading="lazy"
            width="152"
            height="34"
            class="mt-8 -mb-[3%] h-auto w-full opacity-90 [mask-image:linear-gradient(to_bottom,transparent,black_80%)]"
          />
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly enabled = formsEnabled;
  protected readonly state = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  protected readonly year = new Date().getFullYear();
  protected readonly groups = [
    {
      title: 'Explore',
      links: [
        { path: '/how-it-works', label: 'How it works' },
        { path: '/services', label: 'Services' },
        { path: '/about', label: 'About' },
      ],
    },
    {
      title: 'Help',
      links: [
        { path: '/contact', label: 'Contact' },
        { path: '/privacy', label: 'Privacy' },
        { path: '/terms', label: 'Website terms' },
      ],
    },
  ];

  protected async subscribe(event: Event): Promise<void> {
    event.preventDefault();
    this.state.set('sending');
    try {
      await sendForm(event.target as HTMLFormElement, 'New updates sign-up');
      this.state.set('sent');
    } catch {
      this.state.set('failed');
    }
  }
}
