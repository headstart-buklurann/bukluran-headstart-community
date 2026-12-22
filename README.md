# Headstart Play and Daycare Center (Bukluran) Website

Multi-page static website (HTML, CSS, vanilla JavaScript). Design from the Headstart
community site, with the events admin and volunteer sign-up logic from the NSTP site.

## Folder structure

```
headstart-community/
├── index.html, about.html, events.html,
│   volunteer.html, gallery.html, contact.html   <- the pages
├── css/style.css          <- colors, layout, responsive rules (shared)
├── js/
│   ├── script.js          <- mobile menu, scroll effects, gallery viewer (shared)
│   ├── events.js          <- shows events from data/events.json
│   └── volunteer.js       <- sends the volunteer form to Google Sheets
├── data/events.json       <- the list of events (edited by the admin page)
├── admin/                 <- admin page (Decap CMS): index.html + config.yml
└── assets/images/         <- photos; uploads/ is where admin-uploaded event photos go
```

## Run locally in VS Code

1. **File > Open Folder** and pick `headstart-community` (the folder that contains `index.html`).
2. Install **Live Server** (Ritwick Dey), right-click `index.html`, **Open with Live Server**.
3. Do not double-click `index.html`. The events load from `data/events.json`, which browsers block when a page is opened as a plain file.

## Events and the admin page

Events live in `data/events.json`. Each event has a title, date (YYYY-MM-DD), location, optional photo, and details. Past dates move to "Past events" automatically.

The admin page (`/admin/`) lets only logged-in admins add, edit, or delete events, without touching code. When an admin saves, it commits the change to GitHub and the site updates.

**Important: login only works when the site is hosted on Netlify.** The admin uses Netlify Identity + Git Gateway. On GitHub Pages the public website works normally, but `/admin/` cannot log in or save.

To enable the admin on Netlify (free):
1. Put the project in a GitHub repo (the `index.html` at the top level).
2. On netlify.com, **Add new site > Import from Git** and choose the repo.
3. In the Netlify site, open **Site configuration > Identity**, click **Enable Identity**, then under **Services** enable **Git Gateway**. Set registration to **Invite only**.
4. In **Identity**, click **Invite users** and invite the admin emails. They get an email, set a password, and can then use `yoursite.netlify.app/admin/`.
5. In `admin/config.yml`, make sure `branch:` matches your repo's branch (`main` or `master`).

Without Netlify, you can still edit events by hand: open `data/events.json` and follow the same format (or edit the file on GitHub with the pencil icon).

Test the admin on your laptop: in a terminal inside the project, run `npx decap-server`, serve the site with Live Server, and open `/admin/` (the `local_backend: true` line in `config.yml` skips login). It will edit `data/events.json` directly.

## Volunteer sign-up

The form on the Volunteer page is sent by `js/volunteer.js` to a Google Apps Script, which writes into a Google Sheet. To use a different sheet, replace the `GOOGLE_SCRIPT_URL` link at the top of `js/volunteer.js` with the new Apps Script web app URL.
The browser cannot read Google's reply, so after pressing Submit always check the Google Sheet to confirm the entry arrived.

## Colors and logo

The colors come from the Headstart logo: **blue and white** are the main theme, and **red and green** are used for small details (buttons, labels, accents). All colors are at the top of `css/style.css` under `:root`, so you can change them in one place. The logo files are `assets/images/logo.png` (navigation bar) and `assets/images/favicon.png` (browser tab icon).

## Things to fill in

- **Facebook link:** search for `TODO` in `contact.html` and `events.html` and add the real link.
- **Gallery photos:** the gallery uses placeholder images. Put real photos in `assets/images/` and change the `src` and `alt` in `gallery.html`. Keep photos under about 300 KB (about 1200 px wide).
- **Contact number:** `0945 582 1771` came from the NSTP project. Confirm it is correct (it is in `contact.html`).

## Publish

- **GitHub Pages:** upload everything inside this folder to the repo, then **Settings > Pages > Deploy from a branch > main / (root)**. All paths are relative. The admin page will not log in there (see above).
- **Netlify:** needed if you want the working admin page.


## Gallery photos
Staff can add/remove gallery photos at `/admin` > Website Content > Gallery Photos. Photos are stored in `data/gallery.json` and uploaded to `assets/images/uploads/`.
