<p align="center"><img src="docs/logo.png" alt="BZA Running Staff Link Planner logo" width="160"></p>

# BZA Division Running Staff Link Planner

A free, single-page web app for TMR and LP running staff. It shows, from the link rotation, where you are (on duty, at HQ, out of HQ), your next sign-on, rest and PR days, leave planning, family plan, alarms and a large-text cab mode. Works in English, Telugu and Hindi.

- No login, no server. Everything runs in the phone browser.
- Your profile and data are stored only on your own phone. Nothing is uploaded.
- When opened from the web link it can be installed on the home screen and used offline.

Current version: **v2.0** (6 Dec 2026).

## Files

| File | What it is |
|------|------------|
| `index.html` | The app |
| `sw.js` | Offline support (service worker) |
| `manifest.webmanifest` | Home-screen install details |
| `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon.ico`, `favicon-32.png` | App icon pack |
| `docs/logo.png` | Logo (512 px, transparent corners) for documents and posts |
| `docs/BZA_Link_Planner_User_Guide.pdf` | User guide in English, Telugu and Hindi |
| `docs/WhatsApp_Message.txt` | Ready messages to share the app |
| `docs/Pilot_Test_Checklist.md` | Checklist for testing with a few staff before wide release |

## Publish it on GitHub Pages (free)

1. Create a free GitHub account and a new **public** repository, for example `bza-link-planner`.
2. Choose **Add file > Upload files** and upload **all the files above**, keeping the `docs` folder. Commit the changes.
3. Go to **Settings > Pages**. Under *Build and deployment*, set **Source** to *Deploy from a branch*, choose branch **main** and folder **/ (root)**, then **Save**.
4. Wait one or two minutes. The link appears at the top of the Pages screen:
   `https://YOUR-USERNAME.github.io/bza-link-planner/`
5. Open the link in Chrome on a phone and test it. Then share it using the WhatsApp message (replace `[APP LINK]` with your link).

## Install on a phone

Open the link in Chrome, then use the menu (three dots) > **Add to Home screen** or **Install app**. After the first visit the app also opens without internet.

## Updating the app

1. Upload the new `index.html` (same name) and commit. If you changed anything else, upload it too.
2. In `sw.js`, change the version in the line `const V='bza-link-planner-v2.0';` (for example to `v2.1`) so phones refresh their saved copy.
3. Phones that are online pick up the new version the next time the app is opened (sometimes after a second open).

## Important notes

- Data is stored per web address. If you move from a file on your phone to the GitHub link (or to a new link), take a **Backup data** first (More > Show advanced tools) and use **Restore from backup file** on the new address.
- Link data is transcribed from link photos. Always verify with the official link, rules and norms. Predictions assume the link runs as printed.
- Found wrong link data? Use **Report a data error** on the Calendar page. The email is filled in for you.

## Credit

Prepared by A Madhu Babu, Sr PTMR-RJY.
For any corrections, modifications and suggestions, contact andemadhubabu@gmail.com
