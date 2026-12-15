import config from '../../../site.config.json';

export const SITE = config;

/** Where the main call to action goes. Falls back to the contact page while the app is not live. */
export const CTA_URL = config.appLive ? config.appUrl : '/contact';
