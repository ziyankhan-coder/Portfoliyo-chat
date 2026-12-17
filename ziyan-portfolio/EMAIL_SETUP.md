# Enable inbox delivery

The contact form submits directly to the Next.js server. It shows the animated success confirmation only after the configured endpoint confirms mail acceptance. The direct-email link opens the visitor's email app as a fallback. No LinkedIn draft or additional fields are required.

## One-time Google Apps Script setup

You will need to authorize the script on the Google account that should receive portfolio inquiries. You do not need to share a Gmail password or enable access to your inbox.

1. Open [Google Apps Script](https://script.google.com/home/projects/create) while signed in to the intended account. Name the project **Portfolio Contact**.
2. Copy the contents of [Code.gs](integrations/google-apps-script/Code.gs) into the script editor and save. The recipient is fixed to the approved portfolio email address. The sender's email becomes the Reply-To address.
3. In a terminal on your own computer, generate a secret:
   ```bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```
   In Apps Script, open **Project Settings → Script Properties → Add script property**. Set the property name to `CONTACT_SECRET` and paste that random value. Save it. Keep this value private.
4. Select **Deploy → New deployment → Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone** (the server authenticates each request with the private secret). Deploy and authorize your own script's requested permission to send mail. If your Google account or administrator disallows this deployment setting, do not bypass that restriction; use the direct-email link or an approved mail provider instead.
5. Copy your deployed Web app URL; it must look like `https://script.google.com/macros/s/.../exec`, not a `/dev` test deployment.
6. In the Next.js project directory (`ziyan-portfolio`), create `.env.local` and set:
   ```dotenv
   CONTACT_GOOGLE_SCRIPT_URL=YOUR_DEPLOYED_EXEC_URL
   CONTACT_GOOGLE_SCRIPT_SECRET=YOUR_RANDOM_SECRET
   ```
   Replace both placeholders. Never commit this file or put the secret in a `NEXT_PUBLIC_` variable.

### Local and Vercel

- Local: restart `npm run dev` after setting the variables.
- Vercel: open the portfolio project → **Settings → Environment Variables**. Add the same two variables to Production (and Preview only if needed) and redeploy. No credential belongs in GitHub.

Submit a sample inquiry on your site, and confirm the email appears in your inbox or spam folder. Use Reply to check that it targets the email entered by the visitor. A successful provider response confirms acceptance for sending, not guaranteed arrival in the inbox. If sending fails, the form preserves the input and offers an email draft instead.

## Limits and updates

The script only sends to the fixed recipient and requires a private authentication secret. A honeypot, validation, locking, a daily cap of 30 attempts, a best-effort per-sender cap of 3 attempts in 10 minutes, and Google mail quotas reduce abuse. These are basic protections, not a full anti-spam system; consider hosting-side rate limiting if you receive spam. No automatic reply is sent to arbitrary addresses.

If you edit Code.gs later, save and update the existing Apps Script deployment to a new version under **Deploy → Manage deployments**. Verify that the correct deployment URL remains configured.

Alternatively, an existing HTTPS webhook can be configured through `CONTACT_WEBHOOK_URL` and optional `CONTACT_WEBHOOK_TOKEN` (Bearer token). Leave both Google script settings empty to use this option. The webhook must deliver the message and return JSON `{"ok":true}` only after it has accepted the email for sending. A generic HTTP 200 alone does not trigger a success message.

Official guides: [Google Apps Script web apps](https://developers.google.com/apps-script/guides/web), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app), [Vercel environment variables](https://vercel.com/docs/environment-variables).
