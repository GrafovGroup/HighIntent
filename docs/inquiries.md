# Website form delivery

The English and French project inquiry forms POST to the owner's [Formspree form](https://formspree.io/f/mrpqodvj). Open form `mrpqodvj` in the Formspree dashboard to review submissions or manage email notifications. The visitor's `email` field supplies the reply-to address. The public contact address remains info@highintent.ca.

| Submission | Details |
| --- | --- |
| Folvora project inquiry | The homepage and contact page ask for a name, email address and project message. Both use the consultation submission type. |
| Studio consultation | Buyer’s name, company, email, services and markets, plus any goals, phone or website supplied. |
| Domain inquiry | First name, last name and email are required. Company, phone, message and a CAD offer are optional. Each submission includes the selected domain, language, source page and a domain-specific subject. |

Each submission includes its form type, source page, language and notification subject. The Folvora homepage’s “Let’s chat” link jumps to its own form. Interior chat links open the localized contact page. The Domains page directs brand and acquisition inquiries to that same form.

## How the forms work

Project inquiries support a standard HTML POST with JavaScript disabled. Formspree handles the confirmation and uses the language selected on the site. When JavaScript is enabled, the consultation form validates entries and displays Formspree’s result on the page. It preserves the visitor’s entries after an error.

The endpoint is public build configuration in `src/config.mjs`. Changing `FORM_ENDPOINT` for a build updates all forms together. Formspree credentials and notification settings stay in the account. When publishing over a previous PHP installation, previously collected private offer records stay in the hosting account.

## Verification

Run `node scripts/build.mjs`, `node scripts/check-site.mjs` and `node --test scripts/check-inquiry.mjs` from the project root. The site check inspects the generated forms. The inquiry tests simulate provider responses locally. To exercise the form by hand without sending a real inquiry, set `FORM_ENDPOINT` to a local same-origin test receiver before building. A normal submission from the default preview goes to the configured Formspree account.

## Website traffic

Production pages load Umami Cloud to measure page views. Preview builds omit the tracker. The English and French privacy pages describe the data sent with a visit. [Umami pageview data](https://docs.umami.is/docs/tracker-functions)

## Optional inquiry events

With `ANALYTICS_ENABLED=true`, a consent integration must set `window.highIntentConsent.analytics` to `true` for the browser to emit the `highintent:measure` custom event. Revocation applies to subsequent actions immediately. These inquiry events are local browser signals. The site has no listener forwarding them to Umami.

| Event | Trigger |
| --- | --- |
| consultation_click | The visitor activates a consultation link. |
| consultation_start | The visitor first edits the consultation form. |
| consultation_submit_success | Formspree confirms the consultation submission to the page. |
| contact_email_click | The visitor activates an email link. |
| agency_opportunity_accepted | Sales records a unique, qualified consultation in the agency tracker after review. This is an offline event. |

The browser signal contains only the event name and page language. Visitors' names, emails, phone numbers, entered text, destination links and receipt references stay out of the event. Email clicks measure contact intent. Reconcile delivered messages and accepted agency opportunities in the tracker.

