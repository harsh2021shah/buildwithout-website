import { Component, input } from '@angular/core';
import { Reveal } from './reveal';

/** Centred heading block: badge, title and intro. Use `page` for a page's main heading. */
@Component({
  selector: 'app-heading',
  imports: [Reveal],
  template: `
    <div class="mx-auto mb-10 max-w-[720px] text-center md:mb-16" appReveal>
      @if (badge()) {
        <span class="badge mb-5">{{ badge() }}</span>
      }
      @if (page()) {
        <h1 class="h-page">{{ title() }}</h1>
      } @else {
        <h2 class="h-section">{{ title() }}</h2>
      }
      @if (intro()) {
        <p class="mx-auto mt-4 max-w-[600px] md:mt-5 md:text-lg">{{ intro() }}</p>
      }
    </div>
  `,
})
export class Heading {
  readonly title = input.required<string>();
  readonly badge = input('');
  readonly intro = input('');
  readonly page = input(false);
}
