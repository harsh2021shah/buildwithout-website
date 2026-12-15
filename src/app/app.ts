import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './ui/footer';
import { Navbar } from './ui/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  template: `
    <app-navbar />
    <main id="main" tabindex="-1" class="pt-[69px] outline-none">
      <router-outlet />
    </main>
    <app-footer />
  `,
})
export class App {}
