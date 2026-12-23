# Contact form Worker

Cloudflare Worker behind `https://frantiseklachman.com/api/contact`.

It checks the form, verifies [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/),
stores the message in a D1 database, and emails a notification to `hello@frantiseklachman.com`
with the visitor's address as Reply-To. The message is stored first, so a failed email never loses it
(`emailed` stays `0` in that case).

## One-time setup

Run these in the `worker/` folder. You need a Cloudflare account that owns `frantiseklachman.com`.

```sh
npm install
npx wrangler login
```

**1. Database**

```sh
npx wrangler d1 create frantiseklachman-contact
```

Copy the `database_id` it prints into `wrangler.jsonc`, then create the table:

```sh
npm run db:init:remote
```

**2. Turnstile (spam protection)**

In the Cloudflare dashboard open **Turnstile**, add a widget for `frantiseklachman.com`,
and copy the two keys.

```sh
npx wrangler secret put TURNSTILE_SECRET_KEY    # paste the SECRET key
```

The **site key** is public. Save it in the GitHub repository as a variable named
`PUBLIC_TURNSTILE_SITEKEY` (Settings > Secrets and variables > Actions > Variables), then re-run the
site workflow.

**3. Email**

In the dashboard open **Email Service** (Email Sending) and onboard the domain `frantiseklachman.com`.
The Worker sends from `web@frantiseklachman.com` to `hello@frantiseklachman.com`. If your plan only
allows sending to verified addresses, verify `hello@frantiseklachman.com` as a destination.
See the [Workers API docs](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/).

**4. Deploy**

```sh
npm run deploy
```

The route in `wrangler.jsonc` only works while the site's DNS records are proxied (orange cloud).

## Everyday use

```sh
npm run messages      # last 20 messages, including whether the email went out
npm run dev           # local test, see below
```

## Testing locally

1. `npm run db:init:local`
2. Create `worker/.dev.vars` (git ignores it) with Cloudflare's always-passing test secret:
   `TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA`
3. `npm run dev`, then send a test post. The matching test site key for the widget is
   `1x00000000000000000000AA`.

```sh
curl -i http://localhost:8787/api/contact \
  -H 'Accept: application/json' \
  -F name=Test -F email=test@example.com -F message=Hello \
  -F 'cf-turnstile-response=XXXX.DUMMY.TOKEN.XXXX'
```

## What it protects against

- Posts from other sites (Origin check)
- Bots (Turnstile and a hidden honeypot field)
- Oversized or malformed input (length limits, e-mail format check)
- Mail header tricks (only plain text is sent; the name is cleaned before it goes into the subject)

## Privacy note

The database holds name, e-mail address and message for as long as you keep them. Mention this in
your privacy policy and delete old messages when you no longer need them.
