# To do

## Before the first launch

- [ ] Create a Web3Forms access key and add it to `site.config.json`. Send a test message from both forms.
- [ ] Check that the app address opens. If it does not yet, set `appLive` to `false`.
- [ ] Set up GitHub Pages and DNS (see "Publish it" in `README.md`).
- [ ] Have the privacy page and website terms reviewed, and add the legal entity name and a contact
      for privacy requests.

## When moving to buildwithout.com

- [ ] Change `siteUrl` in `site.config.json`. This updates `CNAME`, the sitemap, `robots.txt`,
      canonical links and share previews.
- [ ] Update the DNS records for the new domain, then change the custom domain in **Settings > Pages**
      and turn on **Enforce HTTPS**.
- [ ] Verify the new domain in the GitHub account's Pages settings.
- [ ] In Web3Forms, update the form's name, allowed domain and notification email.
- [ ] Redirect `build.societalpro.com` to the new address, so old links keep working.
- [ ] Change `appUrl` from the temporary `https://bapp.societalpro.com` to `https://app.buildwithout.com`
      once that address opens.
- [ ] Update the domain in `README.md`.
- [ ] Add the new address to Google Search Console and submit the sitemap.
- [ ] Search the repository for `societalpro` to catch anything left over.

## Later

- [ ] Add social media links to the footer once the accounts exist.
- [ ] Replace the sample project in the hero with a real screenshot of the app.
- [ ] Add real testimonials, partner names and prices when they exist.
- [ ] Possible pages, with designs available in the template kept outside this repository: blog and
      article, use cases (for project stories), integrations, and the alternative home page.
