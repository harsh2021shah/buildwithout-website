import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terms',
  imports: [RouterLink],
  template: `
    <section class="section">
      <div class="wrap">
        <div class="rails roomy">
          <article class="prose mx-auto max-w-[760px]">
            <h1 class="h-page">Website terms</h1>
            <p class="text-cloud/60">Last updated: 15 December 2026</p>
            <p>
              These terms apply to this website. The BuildWithout app and any service you buy through
              it have their own terms.
            </p>

            <h2>General information only</h2>
            <p>
              This website explains what BuildWithout does. It is not legal, financial, engineering
              or property advice. Please speak to a qualified professional before you buy land or
              start building.
            </p>

            <h2>What we are not</h2>
            <p>
              BuildWithout is not a developer, promoter, broker, agent or fund manager. Nothing here
              is an offer to sell land, a recommendation of a plot, or an invitation to invest.
            </p>

            <h2>Availability</h2>
            <p>
              BuildWithout is at an early stage. Some services described here may not be available in
              your area yet, and details may change. Pictures of project pages use made-up data.
            </p>

            <h2>Links</h2>
            <p>We are not responsible for the content of other websites we link to.</p>

            <h2>Questions</h2>
            <p>Please use the <a class="text-link" routerLink="/contact">contact form</a>.</p>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class Terms {}
