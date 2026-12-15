import { Component } from '@angular/core';
import { Heading } from './heading';
import { Icon } from './icon';
import { Reveal } from './reveal';

@Component({
  selector: 'app-faq',
  imports: [Heading, Icon, Reveal],
  template: `
    <section class="section" id="faq">
      <div class="wrap">
        <div class="rails roomy">
          <app-heading badge="FAQ" title="Questions people ask first" />
          <div class="mx-auto flex max-w-[900px] flex-col gap-4">
            @for (item of items; track item.q) {
              <details class="card group" name="faq" appReveal>
                <summary
                  class="flex cursor-pointer list-none items-center justify-between gap-5 p-4 text-lg font-medium text-cloud sm:p-5 [&::-webkit-details-marker]:hidden"
                >
                  {{ item.q }}
                  <app-icon
                    name="chevron"
                    class="text-lilac transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p class="px-4 pb-5 text-cloud/70 sm:max-w-[90%] sm:px-5">{{ item.a }}</p>
              </details>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Faq {
  protected readonly items = [
    {
      q: 'Is BuildWithout a builder or developer?',
      a: 'No. You own your land and sign your own contracts. We provide the project tools, the guides and the coordination between you, other members and the professionals you choose.',
    },
    {
      q: 'Do you sell or recommend land?',
      a: 'No. You find and buy land yourself, from an independent seller. We offer checklists, general research on an area, and a review of the land documents by an independent advocate.',
    },
    {
      q: 'Who holds my money?',
      a: 'Not us. Milestone payments are designed to sit in escrow with a regulated bank or payment partner, and to be released only after an independent engineer or architect has certified the work.',
    },
    {
      q: 'What does it cost?',
      a: 'Joining and browsing are free at the start. You pay only for the services you use, and each one shows the professional’s charge and our fee as two separate lines.',
    },
    {
      q: 'Do vendors pay to be listed or ranked?',
      a: 'No. Vendors do not pay for placement, so there is no advertising behind what you see.',
    },
    {
      q: 'Can I use my own architect or contractor?',
      a: 'Yes. You can pick a vendor with a group rate in your area, or bring your own.',
    },
    {
      q: 'Which areas do you cover?',
      a: 'Groups form around a town or area, because shared vendors and bulk orders only make sense when people build near each other. Tell us where you want to build through the contact page.',
    },
    {
      q: 'Is everything available today?',
      a: 'BuildWithout is at an early stage, and services open area by area as groups form. Contact us to check what is available where you are.',
    },
  ];
}
