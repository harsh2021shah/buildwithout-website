import { Component } from '@angular/core';
import { Icon } from './icon';

/** Hero illustration of a project page. All names and figures are made-up sample data. */
@Component({
  selector: 'app-project-preview',
  imports: [Icon],
  template: `
    <figure>
      <div
        class="hero-frame rounded-t-[20px] border border-b-0 border-lilac/20 bg-linear-to-b from-lilac/20 to-primary/20 p-1 pb-0 sm:p-2.5 sm:pb-0"
      >
        <div class="overflow-hidden rounded-t-2xl bg-[#080b14] text-left">
          <div class="flex items-center gap-1.5 bg-ink px-4 py-3" aria-hidden="true">
            <span class="size-2 rounded-full bg-cloud/40"></span>
            <span class="size-2 rounded-full bg-cloud/40"></span>
            <span class="size-2 rounded-full bg-cloud/40"></span>
          </div>
          <div class="p-4 sm:p-7 lg:p-10">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-display text-xl font-semibold text-cloud sm:text-2xl">
                  3-bedroom family home
                </p>
                <p class="text-sm text-cloud/60">Milestone 3 of 6</p>
              </div>
              <span class="chip">Sample project</span>
            </div>

            <div class="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div class="card p-5 lg:row-span-2">
                <p class="font-medium text-cloud">Milestones</p>
                <ol class="mt-4 space-y-3.5 text-sm">
                  @for (step of milestones; track step.name) {
                    <li class="flex items-center gap-3">
                      <app-icon
                        [name]="step.done ? 'check' : 'clock'"
                        [class]="step.done ? 'text-violet' : 'text-cloud/40'"
                      />
                      <span class="flex-1">{{ step.name }}</span>
                      <span class="text-cloud/60">{{ step.note }}</span>
                    </li>
                  }
                </ol>
              </div>

              <div class="card p-5">
                <p class="font-medium text-cloud">Spent so far</p>
                <p class="mt-3 font-display text-3xl font-semibold text-cloud">₹14,80,000</p>
                <p class="text-sm text-cloud/60">of ₹42,00,000 planned</p>
                <div class="mt-4 h-1.5 overflow-hidden rounded-full bg-cloud/10">
                  <div class="h-full w-[35%] rounded-full bg-violet"></div>
                </div>
              </div>

              <div class="card p-5">
                <p class="font-medium text-cloud">Roof slab payment</p>
                <ul class="mt-3 space-y-2 text-sm">
                  <li class="flex items-center gap-2">
                    <app-icon name="check" class="text-violet" /> Photos uploaded
                  </li>
                  <li class="flex items-center gap-2">
                    <app-icon name="check" class="text-violet" /> Engineer certified
                  </li>
                  <li class="flex items-center gap-2 text-lilac">
                    <app-icon name="clock" /> Dispute window open
                  </li>
                </ul>
              </div>

              <div class="card hidden p-5 md:block lg:col-span-2">
                <p class="font-medium text-cloud">Latest decisions</p>
                <ul class="mt-3 divide-y divide-line/50 text-sm">
                  @for (item of decisions; track item.what) {
                    <li class="flex justify-between gap-4 py-2.5">
                      <span>{{ item.what }}</span>
                      <span class="text-cloud/60">{{ item.who }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption class="sr-only">
        Illustration of a project page with milestones, spending, payment status and decisions. The
        data is made up.
      </figcaption>
    </figure>
  `,
})
export class ProjectPreview {
  protected readonly milestones = [
    { name: 'Approvals', done: true, note: 'Paid' },
    { name: 'Foundation', done: true, note: 'Paid' },
    { name: 'Roof slab', done: false, note: 'In review' },
    { name: 'Brickwork', done: false, note: 'Next' },
    { name: 'Services', done: false, note: 'Later' },
    { name: 'Finishing', done: false, note: 'Later' },
  ];
  protected readonly decisions = [
    { what: 'Joined the group order for cement', who: 'Owner' },
    { what: 'Changed window supplier', who: 'Owner' },
    { what: 'Foundation certified', who: 'Engineer' },
  ];
}
