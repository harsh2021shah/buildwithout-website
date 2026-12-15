import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE } from './site';

/** Sets title, description, canonical and share tags from each route's `title` and `data`. */
@Injectable({ providedIn: 'root' })
export class Seo extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const title = this.buildTitle(snapshot) ?? SITE.name;
    const description: string = route.data['description'] ?? '';
    const path = snapshot.url.split(/[?#]/)[0].replace(/^\/|\/$/g, '');
    const url = `${SITE.siteUrl}/${path ? path + '/' : ''}`;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({
      name: 'robots',
      content: route.data['noindex'] ? 'noindex' : 'index, follow',
    });

    const og = {
      'og:type': 'website',
      'og:site_name': SITE.name,
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:image': `${SITE.siteUrl}/img/og.png`,
    };
    for (const [property, content] of Object.entries(og)) this.meta.updateTag({ property, content });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
