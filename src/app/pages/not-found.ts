import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="section">
      <div class="wrap">
        <div class="rails py-28 text-center md:py-40">
          <p class="font-display text-8xl font-semibold text-violet md:text-9xl">404</p>
          <h1 class="h-page mt-4">This page was never built</h1>
          <p class="mt-4">The link may be old, or the address may have a typo.</p>
          <a routerLink="/" class="btn btn-primary mt-8">Back to the homepage</a>
        </div>
      </div>
    </section>
  `,
})
export class NotFound {}
