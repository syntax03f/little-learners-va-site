# Little Learners website

The site for Little Learners After School Activity Center,
https://www.littlelearnersva.com. Built with Astro, hosted on Netlify, edited
with Decap CMS at `/admin/`.

**This repository is public.** Never commit registrations, family details or
passwords. Form submissions stay in Netlify and are not stored here.

## Publishing

1. Go to `https://www.littlelearnersva.com/admin/` and choose **Login with GitHub**.
   Your GitHub account needs write access to this repository.
2. Open **News** to add a post, **Food menu** to update the menu, or **Site details** to change the phone number,
   address, hours and links. Blank details are hidden on the site.
3. Choose **Publish**, then **Publish now**. Netlify rebuilds the site.

There are no drafts. Each publish uses a Netlify build, so finish your edits first.

## Reading form submissions

In Netlify, open the site and choose **Forms**. Questions are under `contact` and
registrations are under `registration`.

## One-time Netlify setup

1. **Add new project > Import an existing project > GitHub**, and pick
   `little-learners-va-site`. Build settings come from `netlify.toml`.
2. **Forms:** enable form detection, then redeploy. Without this, submissions are
   not saved. Add an email notification for each form.
3. **Domain management:** add `littlelearnersva.com`, make
   `www.littlelearnersva.com` the primary domain, and set the DNS records Netlify
   shows at the registrar.
4. **Editor login:** on GitHub, go to **Settings > Developer settings > OAuth Apps**
   and create an app with the callback URL `https://api.netlify.com/auth/done`.
   In Netlify, under **Access & security > OAuth**, install the GitHub provider with
   that app's client ID and secret.
5. Send a test through both forms and publish a test news post.

## Development

```
npm install
npm run dev
npm run build
```
