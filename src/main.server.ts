import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { App } from './app/app';
import { serverConfig } from './app/app.config.server';

/* Only used at build time, to write each page out as static HTML. */
export default (context: BootstrapContext) => bootstrapApplication(App, serverConfig, context);
