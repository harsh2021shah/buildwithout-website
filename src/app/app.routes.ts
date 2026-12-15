import { Routes } from '@angular/router';
import { Home } from './pages/home';

/* Adding a page here is enough: it is pre-rendered and added to the sitemap on build. */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: Home,
    title: 'BuildWithout | Build your own home, without the hidden costs',
    data: {
      description:
        'A community and project-management platform for people building their own homes in India. Clear prices, shared buying power and payments tied to verified work.',
    },
  },
  {
    path: 'how-it-works',
    loadComponent: () => import('./pages/how-it-works').then((m) => m.HowItWorks),
    title: 'How it works | BuildWithout',
    data: {
      description:
        'From your first checklist to the final milestone: how building your own home with BuildWithout works, step by step.',
    },
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services').then((m) => m.Services),
    title: 'Services and pricing | BuildWithout',
    data: {
      description:
        'Land document reviews, area research, group orders and project tools. Every service shows the professional’s cost and our fee separately.',
    },
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about').then((m) => m.About),
    title: 'About | BuildWithout',
    data: {
      description:
        'Why BuildWithout exists, what we do for people building their own homes, and what we deliberately do not do.',
    },
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact').then((m) => m.Contact),
    title: 'Contact | BuildWithout',
    data: {
      description:
        'Ask a question, get support, or tell us where you want to build. Members, professionals and vendors are all welcome.',
    },
  },
  {
    path: 'privacy',
    loadComponent: () => import('./pages/privacy').then((m) => m.Privacy),
    title: 'Privacy | BuildWithout',
    data: { description: 'What this website collects, why, and who processes it.' },
  },
  {
    path: 'terms',
    loadComponent: () => import('./pages/terms').then((m) => m.Terms),
    title: 'Website terms | BuildWithout',
    data: { description: 'The terms that apply when you use the BuildWithout website.' },
  },
  {
    path: '404',
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFound),
    title: 'Page not found | BuildWithout',
    data: { noindex: true },
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFound),
    title: 'Page not found | BuildWithout',
    data: { noindex: true },
  },
];
