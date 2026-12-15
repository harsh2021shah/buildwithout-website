import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { IconName, ICONS } from './icons';

const SVG =
  '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';

@Component({
  selector: 'app-icon',
  template: '',
  host: { class: 'inline-block size-5 shrink-0', '[innerHTML]': 'svg()' },
})
export class Icon {
  readonly name = input.required<IconName>();
  private readonly sanitizer = inject(DomSanitizer);
  // Safe: the markup only ever comes from our own icons.ts.
  protected readonly svg = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(`${SVG}${ICONS[this.name()]}</svg>`),
  );
}
