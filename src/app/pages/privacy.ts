import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy',
  imports: [RouterLink],
  template: `
    <section class="section">
      <div class="wrap">
        <div class="rails roomy">
          <article class="prose mx-auto max-w-[760px]">
            <h1 class="h-page">Privacy</h1>
            <p class="text-cloud/60">Last updated: 15 December 2026</p>
            <p>
              This page covers the BuildWithout website you are reading now. The BuildWithout app is
              separate and has its own privacy information.
            </p>

            <h2>What we collect</h2>
            <ul>
              <li>
                <strong>Contact form:</strong> your name, email address, topic, message and, if you
                add it, your town or area.
              </li>
              <li><strong>Updates sign-up:</strong> your email address.</li>
            </ul>
            <p>This website sets no advertising or analytics cookies and does not track you.</p>

            <h2>Why we collect it</h2>
            <p>
              We use contact details to reply to you, and the sign-up list to send the updates you
              asked for. We do not sell this information.
            </p>

            <h2>Who processes it</h2>
            <ul>
              <li>
                <a class="text-link" href="https://web3forms.com/privacy">Web3Forms</a> receives what
                you submit in our forms and emails it to us.
              </li>
              <li>
                <a
                  class="text-link"
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  >GitHub Pages</a
                >
                hosts this website and may log technical data such as your IP address.
              </li>
            </ul>
            <p>These companies may process data outside India.</p>

            <h2>Your choices</h2>
            <p>
              You can ask to see, correct or delete what you sent us, or to stop receiving updates.
              Use the <a class="text-link" routerLink="/contact">contact form</a> and choose “Privacy
              request”.
            </p>

            <h2>Changes</h2>
            <p>If this page changes, we will update the date at the top.</p>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class Privacy {}
