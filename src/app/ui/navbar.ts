import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Cta } from './cta';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, Cta],
  host: { '(document:keydown.escape)': 'open.set(false)' },
  template: `
    <header class="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md">
      <div class="wrap">
        <div class="rails">
          <div class="flex h-[68px] items-center justify-between gap-5">
            <a routerLink="/" (click)="open.set(false)" aria-label="BuildWithout home">
              <img src="/img/logo.svg" alt="" width="152" height="34" class="h-7 w-auto sm:h-8" />
            </a>

            <nav
              id="menu"
              aria-label="Main"
              class="absolute inset-x-0 top-full border-b border-line bg-raised px-5 py-4 lg:static lg:block lg:border-0 lg:bg-transparent lg:p-0"
              [class.hidden]="!open()"
            >
              <ul class="flex flex-col lg:flex-row lg:items-center lg:gap-7">
                @for (link of links; track link.path) {
                  <li>
                    <a
                      [routerLink]="link.path"
                      routerLinkActive="!text-lilac"
                      ariaCurrentWhenActive="page"
                      (click)="open.set(false)"
                      class="block py-3 text-base text-cloud/80 transition-colors hover:text-cloud lg:text-sm"
                      >{{ link.label }}</a
                    >
                  </li>
                }
              </ul>
            </nav>

            <div class="flex items-center gap-3">
              <app-cta>Open the app</app-cta>
              <button
                type="button"
                class="flex size-10 cursor-pointer flex-col items-center justify-center gap-1.5 lg:hidden"
                aria-controls="menu"
                [attr.aria-expanded]="open()"
                [attr.aria-label]="open() ? 'Close menu' : 'Open menu'"
                (click)="open.set(!open())"
              >
                <span
                  class="h-0.5 w-6 bg-white transition-transform"
                  [class]="open() ? 'translate-y-1 rotate-45' : ''"
                ></span>
                <span
                  class="h-0.5 w-6 bg-white transition-transform"
                  [class]="open() ? '-translate-y-1 -rotate-45' : ''"
                ></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
})
export class Navbar {
  protected readonly open = signal(false);
  protected readonly links = [
    { path: '/how-it-works', label: 'How it works' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];
}
