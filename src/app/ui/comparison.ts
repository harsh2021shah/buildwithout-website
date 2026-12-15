import { Component } from '@angular/core';
import { Heading } from './heading';
import { Icon } from './icon';
import { Reveal } from './reveal';

@Component({
  selector: 'app-comparison',
  imports: [Heading, Icon, Reveal],
  template: `
    <section class="section">
      <div class="wrap">
        <div class="rails roomy">
          <app-heading
            badge="Where we stand"
            title="Clear about what we are, and what we are not"
            intro="Staying out of land sales and away from your money is how we stay on your side."
          />
          <div class="grid gap-5 md:grid-cols-2">
            <div class="card !border-violet/40 p-5 sm:p-8" appReveal>
              <h3 class="text-2xl font-medium">BuildWithout is</h3>
              <div class="rule my-5"></div>
              <ul class="space-y-4">
                @for (item of is; track item) {
                  <li class="flex gap-3">
                    <app-icon name="check" class="mt-0.5 text-violet" />{{ item }}
                  </li>
                }
              </ul>
            </div>
            <div class="card p-5 sm:p-8" appReveal>
              <h3 class="text-2xl font-medium">BuildWithout is not</h3>
              <div class="rule my-5"></div>
              <ul class="space-y-4">
                @for (item of isNot; track item) {
                  <li class="flex gap-3">
                    <app-icon name="x" class="mt-0.5 text-cloud/50" />{{ item }}
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Comparison {
  protected readonly is = [
    'A community and project-management tool for people building their own homes',
    'A provider of itemised services, such as area research and document-review coordination',
    'A coordinator of group rates and group orders',
    'A source of checklists and guides for land buyers',
    'Paid by the people who use it, never by vendors',
  ];
  protected readonly isNot = [
    'A real estate developer or promoter',
    'A seller, broker or agent for any land',
    'A holder of anyone’s money',
    'A go-between who contacts sellers or negotiates prices',
    'The party that certifies construction quality',
  ];
}
