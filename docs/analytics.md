# Analytics

The site counts page views with [Umami Cloud](https://cloud.umami.is), without cookies and without a consent banner.

## Setup

1. In Umami, add a website for `edsoignies.be`. The account must use the **EU** data region (Settings → Account → Data region): the privacy page says so.
2. Copy its website ID into `umami.websiteId` in `app/app.config.ts`.

Nothing is sent while the ID is empty. Only visits on the address set in `nuxt.config.ts` (`siteUrl`) count, so local and Firebase preview visits are ignored.

## What is sent

`app/plugins/analytics.client.ts` sends one request per page view with the website ID, the site's host name, the page path and a random salt. The browser adds the IP address and the user agent, as for any request.

Umami's own script is not used, because it also reads the screen size, the language, the referrer and the local storage of the visitor. European guidelines treat such reading like a cookie ([EDPB 2/2023](https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf)), and the Belgian authority gives [no exemption for statistics](https://dataprotectionauthority.be/professionnel/themes/internet/cookies).

Umami recognizes a visitor by hashing the IP address, the user agent and a salt. The salt changes at every page view, so two views can never be linked.

## Reading the dashboard

- **Reliable:** page views, pages, countries, browsers.
- **Not meaningful:** visitors, visits, bounce rate and visit duration, since every page view looks like a new visitor. Referrers, screens and languages stay empty.

## Refusing

Visitors can refuse on the privacy page. Browsers that send Do Not Track or Global Privacy Control are never counted.

If you add events, screen sizes or a visitor count, update the privacy page and check again whether consent becomes necessary.
