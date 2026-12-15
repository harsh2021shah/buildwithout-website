import { Component, input } from '@angular/core';
import { CTA_URL } from '../core/site';

/** The main "go to the app" button. Its destination is set in site.config.json. */
@Component({
  selector: 'app-cta',
  template: `<a [href]="url" class="btn" [class]="look() === 'light' ? 'btn-light' : 'btn-primary'"
    ><ng-content>Get started free</ng-content></a
  >`,
})
export class Cta {
  readonly look = input<'primary' | 'light'>('primary');
  protected readonly url = CTA_URL;
}
