import { Component } from '@angular/core';
import { ClosingCta } from '../ui/closing-cta';
import { Heading } from '../ui/heading';
import { Icon } from '../ui/icon';
import { IconName } from '../ui/icons';
import { Reveal } from '../ui/reveal';

interface Step {
  icon: IconName;
  title: string;
  text: string;
}

@Component({
  selector: 'app-how-it-works',
  imports: [ClosingCta, Heading, Icon, Reveal],
  template: `
    <section class="section">
      <div class="wrap">
        <div class="rails roomy">
          <app-heading
            [page]="true"
            badge="How it works"
            title="Your land, your contracts, your home"
            intro="You make the decisions. BuildWithout gives you the guides, the tools and the people to make them well."
          />
          <ol class="mx-auto flex max-w-[900px] flex-col gap-5">
            @for (step of steps; track step.title; let i = $index) {
              <li class="card flex flex-col gap-5 p-5 sm:flex-row sm:p-8" appReveal>
                <span class="icon-box"><app-icon [name]="step.icon" /></span>
                <div class="flex-1">
                  <span class="text-sm font-medium text-lilac">Step {{ i + 1 }}</span>
                  <h2 class="mt-1 text-2xl font-medium">{{ step.title }}</h2>
                  <p class="mt-3 text-cloud/75">{{ step.text }}</p>
                </div>
              </li>
            }
          </ol>
        </div>
      </div>
    </section>

    <section class="section" id="payments">
      <div class="wrap">
        <div class="rails roomy">
          <app-heading
            badge="Payments"
            title="How a milestone gets paid"
            intro="No single person can release a payment, and that includes us."
          />
          <ol class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            @for (step of release; track step.title; let i = $index) {
              <li class="card p-5 pb-8" appReveal>
                <div class="flex items-center justify-between">
                  <span class="icon-box"><app-icon [name]="step.icon" /></span>
                  <span class="chip">{{ i + 1 }}</span>
                </div>
                <h3 class="mt-6 text-xl font-medium">{{ step.title }}</h3>
                <div class="rule my-4"></div>
                <p class="text-cloud/70">{{ step.text }}</p>
              </li>
            }
          </ol>
          <div class="mt-5 grid gap-5 md:grid-cols-2">
            <div class="card p-5 sm:p-8" appReveal>
              <h3 class="text-xl font-medium">Your own house</h3>
              <p class="mt-3 text-cloud/75">
                Contracts and invoices stay in your name, between you and your vendor.
              </p>
            </div>
            <div class="card p-5 sm:p-8" appReveal>
              <h3 class="text-xl font-medium">Shared purchases</h3>
              <p class="mt-3 text-cloud/75">
                Members order together for things like cement and steel, and each still receives their
                own invoice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <app-closing-cta />
  `,
})
export class HowItWorks {
  protected readonly steps: Step[] = [
    {
      icon: 'book',
      title: 'Learn first',
      text: 'Browse projects and read the checklists and guides on land, titles, approvals and building costs. You do not have to join anything, and joining is free at the start.',
    },
    {
      icon: 'map',
      title: 'Find your land',
      text: 'You find and buy your plot from an independent seller. We do not contact sellers, negotiate prices or pass messages, so nobody here earns from your purchase.',
    },
    {
      icon: 'file',
      title: 'Have the documents reviewed',
      text: 'You can commission a review of the title, encumbrance, mutation, land-use status and litigation records. An independent advocate does the work and signs the report. Whether to buy is always your decision.',
    },
    {
      icon: 'users',
      title: 'Join a group near you',
      text: 'A group is made up of members building in the same town or area. Being close together is what makes shared vendors and bulk orders worthwhile.',
    },
    {
      icon: 'store',
      title: 'Choose your vendors',
      text: 'Ask for architecture, approvals, materials or construction. Pick a vendor who has agreed a group rate for your area, or bring your own.',
    },
    {
      icon: 'hammer',
      title: 'Build and track',
      text: 'Milestones, photos, invoices and decisions are logged on your project page, so there is one record of who did what, when, and for how much.',
    },
  ];

  protected readonly release: Step[] = [
    {
      icon: 'camera',
      title: 'Work is reported',
      text: 'The vendor marks the milestone complete and adds photos and documents.',
    },
    {
      icon: 'ruler',
      title: 'Work is certified',
      text: 'An independent licensed engineer or architect checks and certifies it.',
    },
    {
      icon: 'clock',
      title: 'You get time to object',
      text: 'A short dispute window opens before any money moves.',
    },
    {
      icon: 'lock',
      title: 'Payment is released',
      text: 'The regulated bank or payment partner running the escrow pays the vendor.',
    },
  ];
}
