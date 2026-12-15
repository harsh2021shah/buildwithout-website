import { afterNextRender, Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cta } from './cta';
import { Reveal } from './reveal';

@Component({
  selector: 'app-closing-cta',
  imports: [Cta, Reveal, RouterLink],
  template: `
    <section class="section">
      <div class="wrap">
        <div class="rails roomy">
          <div
            class="card relative isolate overflow-hidden px-5 py-10 sm:px-9 sm:py-16 lg:py-[90px]"
            appReveal
          >
            <video
              #video
              class="absolute inset-0 -z-1 hidden size-full object-cover sm:block"
              src="/img/newsletter.webm"
              preload="none"
              loop
              muted
              playsinline
              aria-hidden="true"
              tabindex="-1"
            ></video>
            <div class="max-w-[580px] sm:w-[65%]">
              <h2 class="h-section">Build your home. Leave the rest out.</h2>
              <p class="mt-4 sm:mt-5">
                Read the guides, look around and see who else is building near you. Joining is free.
              </p>
              <div class="mt-6 flex flex-wrap gap-3 sm:mt-10">
                <app-cta />
                <a routerLink="/contact" class="btn btn-ghost">Talk to us</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ClosingCta {
  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');

  constructor() {
    afterNextRender(() => {
      const still = matchMedia('(prefers-reduced-motion: reduce), (max-width: 639px)').matches;
      const video = this.video().nativeElement;
      video.muted = true; // Browsers only autoplay when this is set as a property.
      if (still) return;
      video.play().catch(() => {}); // Decorative, so a blocked autoplay is fine.
    });
  }
}
