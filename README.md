# Webby

Webby’s studio, project enquiry form, public guide and private inbox. The public portfolio lives at [webby-websites.netlify.app](https://webby-websites.netlify.app/).

## Local review

Use Node 24 and npm in a fresh working copy.

```sh
npm ci
npm run setup:local
npm run check
npm start
```

Visit [the home page](http://127.0.0.1:3477/) and [the studio desk](http://127.0.0.1:3477/admin/) in the same browser. The second command is one-time setup. It refuses to overwrite existing local settings. The local key is in `.private/local.key`. Treat it as a password. Use made-up test data only.

- `npm run check` runs TypeScript, integration tests and the static build.
- `npm run dev` previews the Next.js front end. For working forms and sign-in, use the built preview with `npm start`. Rebuild after front-end edits.
- Browser code and content are under `src/`. Update services, contacts and people in `src/data/`. Keep guide answers consistent with public copy and extend the tests when changing them.
- The guide is a bounded, browser-side retrieval system. It ranks public passages, resolves follow-up topics and builds responses with links. In supported browsers an already available English model can select sentence IDs. A deadline, strict validation and full policy passages protect the fallback. Other browsers and Hinglish responses use deterministic extraction and composition. No model download or remote inference is required. The guide never reads inbox records or visitor files.
- The site and enquiry form use English. English and Roman-script Hinglish are conversation options. Update both language versions of an answer together. Opening a suggested outline uses service and public example IDs to prepare an English draft. It preserves existing text, never copies chat messages and never submits automatically.
- The budget selector suggests a currency from the browser locale. It does not infer physical location. Other is available for estimates and requires a specific deal currency before recording a quote or receipt. No exchange rates are applied.
- The four interactive product concepts run in the visitor’s tab. Try a bilingual café pickup at `/ember/`, confirm a deposit and release a job at `/workshop/`, take a practice test with a simulated lost reply at `/exam/`, or route a bilingual dealer enquiry across three fictional brands at `/catalogue/`. The catalogue pack editor is an in-memory demonstration. Copying a sample requires an explicit click and no message is transmitted. Refreshing clears their sample state. They send no real orders, payments or student results. Only the separate project form accepts enquiries.
- Films on `/motion/` start on demand and include WebVTT captions. Ember has English and Hindi editions. Update `src/data/films.ts` and the corresponding posters and captions together. Test the language switch and playback with sound.
- Enquiries started from demos identify the originating example in the inbox. These labels are visitor-controlled and never constitute evidence of a payment or a real client project.

## Deploying the studio

The production build exports static pages for CDN delivery and bundles three Netlify Functions. A static-only copy has no working inbox. Use the lockfile, Node 24 and the settings in `netlify.toml`. Keep the deployed source free of local credentials, local database files and private samples. Existing Vercel deployment hooks for this version are disabled.

Configure the following server variables for the production site before deploying. Keep them out of the repository, browser bundle, public logs and untrusted builds. Use a different pair for isolated test environments.

| Variable | Contents |
|---|---|
| WEBBY_KEY | 32 independently random bytes encoded as 64 lowercase hex characters. Retain securely with backups. |
| WEBBY_ADMIN_SHA256 | Lowercase SHA-256 hex digest of the owner's random high-entropy login key, without trailing whitespace. Give the actual login key only to the operator. |

The local SQLite store and production storage are separate. Netlify Blobs provides durable site-wide key/value storage with strong reads. Production uses `webby-desk-v1`. Other deploy contexts use a separate store and require their own keys. Credentials are checked before storage access. Records, attachments and session state are encrypted using AES-256-GCM with distinct random nonces. The key also protects request identifiers. Replacing it without migration loses access to existing records. Rotate the owner login by replacing only its digest and redeploying.

There is a single operator session, with a two-hour maximum. A fresh login invalidates the previous one. The owner field is for assignments within the studio. No public registration or separate staff accounts. Optional notification variables in `.env.example` require an established mail service and verified sender. By default the inbox is authoritative and notifications are off. Check it directly.

## Operating the inbox

1. Confirm a receipt reference before counting an enquiry. The server handles retries and guards conflicting edits. Refresh if another session has changed the record.
2. Filter by owner, source or stage, then search for the reference, customer or service. Selecting a total filters the queue. Clear filters to return to all records. A warning identifies an open enquiry that is outside the current results. Load all relevant pages before exporting or using totals. Verify the customer identity and scope before following links. Treat attachments as untrusted even when the file signature matches.
3. Record agreed quotes separately from confirmed receipts. Amounts are cumulative for one enquiry in its selected currency. Pending quotes include the Quoted stage. The balance total adds positive quote amounts left after recorded payments on Won and Delivered work. Follow-up dates on delivered projects can still flag an unpaid balance. The receipts total includes closed projects and excludes spam. Totals cover loaded records regardless of search filters. A payment needs a date and brief internal reference. No bank sync, exchange rates or automated outreach.
4. CSV includes only visible records and contains personal information. Keep it private. It does not include attachments. Review retention on closure. Erasure requires the matching reference and removes the live record and its attached file. Handle private backups separately.

## Appointment demo

Use `/appointment/` with an optional `?for=salon`, `?for=dental`, `?for=cafe` or `?for=gym`. These are fictional examples. The date window starts tomorrow in India at the time the page loads. Each business has its own draft. English and Hindi share the same selection. Unavailable slots require another selection. A request becomes a simulated appointment only after staff confirmation or customer acceptance of an alternative time. No visitor details, appointment data, messages or payments leave the demo. Choosing “Plan my booking page” opens an empty project brief.

## Release checks

Confirm the homepage, legacy booking redirect, mobile menu, bilingual demo, guide, media playback and captions. In a local or isolated test environment, submit a synthetic enquiry, verify its reference from the authenticated desk, test editing, download only the synthetic file, then erase that record and sign out. Never use a public load generator. Review free-plan usage before major promotions. A static front end reduces work per visit. Media delivery, function requests and storage remain metered. The private desk scans record keys for each page and keeps just the newest 26. If the volume makes list reads expensive, move that index to a paginated database before raising traffic. Local throughput is not a production capacity guarantee.
