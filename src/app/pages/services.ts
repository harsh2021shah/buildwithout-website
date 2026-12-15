import { Component } from '@angular/core';
import { ClosingCta } from '../ui/closing-cta';
import { Heading } from '../ui/heading';
import { Icon } from '../ui/icon';
import { IconName } from '../ui/icons';
import { Reveal } from '../ui/reveal';

interface Service {
  icon: IconName;
  title: string;
  text: string;
  points: string[];
}

interface Price {
  icon: IconName;
  label: string;
  title: string;
  text: string;
  featured?: boolean;
}

@Component({
  selector: 'app-services',
  imports: [ClosingCta, Heading, Icon, Reveal],
  template: `
    <section class="section">
      <div class="wrap">
        <div class="rails roomy">
          <app-heading
            [page]="true"
            badge="Services"
            title="Pay for what you use, and see what it costs"
            intro="Pick only the help you need. Each service lists the professional’s charge and our fee separately."
          />
          <ul class="grid gap-5 md:grid-cols-2">
            @for (service of services; track service.title) {
              <li class="card p-5 sm:p-8" appReveal>
                <span class="icon-box"><app-icon [name]="service.icon" /></span>
                <h2 class="mt-6 text-2xl font-medium">{{ service.title }}</h2>
                <p class="mt-3 text-cloud/75">{{ service.text }}</p>
                <div class="rule my-5"></div>
                <ul class="space-y-3">
                  @for (point of service.points; track point) {
                    <li class="flex gap-3">
                      <app-icon name="check" class="mt-0.5 text-violet" />{{ point }}
                    </li>
                  }
                </ul>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>

    <section class="section" id="pricing">
      <div class="wrap">
        <div class="rails roomy">
          <app-heading
            badge="Pricing"
            title="How our pricing works"
            intro="You will always see the exact amount before you agree to anything."
          />
          <ul class="grid gap-5 lg:grid-cols-3">
            @for (price of pricing; track price.title) {
              <li
                class="card p-5 pb-9 sm:p-7"
                [class]="
                  price.featured
                    ? '!border-violet/50 bg-linear-to-b from-primary/40 to-panel'
                    : ''
                "
                appReveal
              >
                <div class="flex items-center gap-3">
                  <app-icon [name]="price.icon" class="size-6" />{{ price.label }}
                </div>
                <h3 class="mt-6 text-4xl font-semibold">{{ price.title }}</h3>
                <p class="mt-4 text-cloud/75">{{ price.text }}</p>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
    <app-closing-cta />
  `,
})
export class Services {
  protected readonly services: Service[] = [
    {
      icon: 'file',
      title: 'Land document review',
      text: 'An independent advocate goes through the paperwork for a plot you have found and tells you what it shows.',
      points: [
        'Title, encumbrance, mutation and land-use records',
        'Litigation search',
        'A report signed by the advocate, not by us',
      ],
    },
    {
      icon: 'map',
      title: 'Area research reports',
      text: 'What it would be like to build and live in a locality. Useful whether or not you end up buying there.',
      points: [
        'Water supply and electricity',
        'Schools and transport',
        'Local risks to know about',
      ],
    },
    {
      icon: 'truck',
      title: 'Group rates and orders',
      text: 'Members in one area order together, so each gets a price that would be hard to reach alone.',
      points: [
        'Price agreed once enough members sign up',
        'Open for a fixed time, so you know when it closes',
        'Your own invoice, in your own name',
      ],
    },
    {
      icon: 'folder',
      title: 'Project tools',
      text: 'One place to run your build, from the first drawing to the last receipt.',
      points: [
        'Project page with milestones, costs and decisions',
        'Document vault and contract templates',
        'Complaint log and a step-by-step dispute route',
      ],
    },
  ];

  protected readonly pricing: Price[] = [
    {
      icon: 'book',
      label: 'Joining and browsing',
      title: 'Free',
      text: 'Read the guides, look through projects and join a group. This is free at the start.',
    },
    {
      icon: 'receipt',
      label: 'Services',
      title: 'Pay as you go',
      text: 'The professional’s or vendor’s charge and our fee, on two separate lines. Our fee never depends on a land sale going through.',
      featured: true,
    },
    {
      icon: 'store',
      label: 'For vendors',
      title: 'No paid ranking',
      text: 'Vendors do not pay for placement, so nobody can buy their way to the top of your list.',
    },
  ];
}
