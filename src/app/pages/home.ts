import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClosingCta } from '../ui/closing-cta';
import { Comparison } from '../ui/comparison';
import { Cta } from '../ui/cta';
import { Faq } from '../ui/faq';
import { Heading } from '../ui/heading';
import { Icon } from '../ui/icon';
import { IconName } from '../ui/icons';
import { ProjectPreview } from '../ui/project-preview';
import { Reveal } from '../ui/reveal';

interface Item {
  icon: IconName;
  title: string;
  text: string;
}

@Component({
  selector: 'app-home',
  imports: [ClosingCta, Comparison, Cta, Faq, Heading, Icon, ProjectPreview, Reveal, RouterLink],
  templateUrl: './home.html',
})
export class Home {
  protected readonly without = [
    'hidden costs',
    'broker commissions',
    'developer margins',
    'guesswork',
    'paid rankings',
    'lost paperwork',
    'paying for unverified work',
  ];

  protected readonly steps: Item[] = [
    {
      icon: 'book',
      title: 'Learn first',
      text: 'Browse projects and read plain checklists on land, titles, approvals and building costs. It is free.',
    },
    {
      icon: 'map',
      title: 'Choose your land',
      text: 'You find and buy your own plot. Before you commit, you can have the documents reviewed by an independent advocate.',
    },
    {
      icon: 'users',
      title: 'Join people building nearby',
      text: 'Become part of a group in the same town or area, so shared vendors and bulk orders make sense.',
    },
    {
      icon: 'hammer',
      title: 'Build and track',
      text: 'Pick your vendors, log every milestone, and release payments only when the work has been checked.',
    },
  ];

  protected readonly features: Item[] = [
    {
      icon: 'eye',
      title: 'Open project pages',
      text: 'Progress, costs, milestones and decisions in one place. Your identity and bank details stay private.',
    },
    {
      icon: 'users',
      title: 'Group rates and orders',
      text: 'Vendors commit to a price once enough members sign up. You still get your own invoice.',
    },
    {
      icon: 'file',
      title: 'Land document review',
      text: 'An independent advocate reviews the title and records, and signs the report in their own name.',
    },
    {
      icon: 'store',
      title: 'Vendor profiles',
      text: 'See past projects, ratings and dispute records. Vendors cannot pay to be ranked higher.',
    },
    {
      icon: 'folder',
      title: 'Documents and templates',
      text: 'Contracts, milestone schedules and receipts kept together, with templates to start from.',
    },
    {
      icon: 'scale',
      title: 'A clear route for disputes',
      text: 'Every milestone has a window to raise a problem, with named steps that lead to mediation.',
    },
  ];

  protected readonly release: { icon: IconName; text: string }[] = [
    { icon: 'camera', text: 'Vendor reports the milestone with photos' },
    { icon: 'ruler', text: 'Independent engineer or architect certifies it' },
    { icon: 'clock', text: 'You get time to raise a dispute' },
    { icon: 'lock', text: 'Escrow partner releases the payment' },
  ];
}
