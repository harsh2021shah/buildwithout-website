import { Component } from '@angular/core';
import { ClosingCta } from '../ui/closing-cta';
import { Comparison } from '../ui/comparison';
import { Heading } from '../ui/heading';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-about',
  imports: [ClosingCta, Comparison, Heading, Reveal],
  template: `
    <section class="section">
      <div class="wrap">
        <div class="rails roomy">
          <app-heading
            [page]="true"
            badge="About"
            title="Building a home should not mean building it blind"
            intro="BuildWithout is a community of home builders, with a platform that guides each member through their own project."
          />
          <div class="mx-auto grid max-w-[1000px] gap-5 md:grid-cols-2">
            <div class="card p-5 sm:p-8" appReveal>
              <h2 class="text-2xl font-medium">The problem</h2>
              <div class="rule my-5"></div>
              <ul class="list-disc space-y-3 pl-5 text-cloud/75">
                <li>Large margins are added along the way, and many costs stay hidden.</li>
                <li>Delays, diverted funds and poor quality have worn down trust.</li>
                <li>One person building one house has little bargaining power.</li>
                <li>Land records are hard to check and differ from state to state.</li>
              </ul>
            </div>
            <div class="card p-5 sm:p-8" appReveal>
              <h2 class="text-2xl font-medium">Our answer</h2>
              <div class="rule my-5"></div>
              <ul class="list-disc space-y-3 pl-5 text-cloud/75">
                <li>Show the cost of every service, including our own fee.</li>
                <li>Tie payments to work that an independent professional has checked.</li>
                <li>Bring neighbours together so they can order as a group.</li>
                <li>Keep one open record of progress, costs and decisions.</li>
              </ul>
            </div>
          </div>
          <p class="mx-auto mt-12 max-w-[760px] text-center text-lg md:text-xl" appReveal>
            Our aim is to save members money and spare them surprises. We are not here to maximise
            profit. The goal is to cover our costs and keep going.
          </p>
        </div>
      </div>
    </section>
    <app-comparison />
    <app-closing-cta />
  `,
})
export class About {}
