# Amit Ekwal & Associates — Developer handover

## Hosted company portal

The repository also includes `company_portal/`, a Django application with a browser-based news and enquiry admin. See `company_portal/README.md` for setup and hosting steps. This is the recommended deployment when the company wants to manage news without GitHub.

The portal has been tested locally. Public deployment and the company's domain connection still require the hosting account. The existing GitHub Pages site remains static.

## Project

The site is a static HTML/CSS/JavaScript frontend with an optional Node.js enquiry server and SQLite storage. The source repository is:
https://github.com/harsh9661/amit-ekwal-associates-website

The current GitHub Pages site is:
https://harsh9661.github.io/amit-ekwal-associates-website/

GitHub Pages serves the frontend only. It cannot receive enquiries through the Node backend. The firm's purchased domain has not been connected in this project.

## Run locally

Use Node.js 22.13 or newer with the built-in SQLite module.

~~~powershell
node server.js
~~~

Open http://localhost:3000. Submit a test enquiry and view saved records from a second terminal:

~~~powershell
node list-enquiries.js
~~~

The default database is `data/enquiries.sqlite`. Set `ENQUIRY_DB` to choose another location and `PORT` to choose a different port.

## Production launch

1. Confirm the domain name, registrar, hosting account and deployment owner with the firm.
2. Choose a Node.js host with persistent disk storage. Deploy the repository with `node server.js` as the start command. Set `ENQUIRY_DB` to a file on the persistent disk.
3. Connect the firm's domain to the chosen host using that host's current setup instructions. Confirm the public site and enquiry endpoint work on the final domain.
4. Submit a test enquiry and confirm it appears via `node list-enquiries.js` on the host. Arrange backups, retention and a process for handling enquiries.
5. Have the firm review the privacy notice, terms, service descriptions, contact details and founder details before launch.

The enquiry backend currently provides SQLite storage and a command-line listing. Email notifications and a browser-based enquiry dashboard are not implemented.

## News publishing

Run `node news-admin-server.js` on a developer or firm's PC and open http://127.0.0.1:3001. The local panel edits news, saves browser drafts and publishes by committing and pushing `news.md` to the repository. It requires Git and an authenticated GitHub connection. Local `main` must match `origin/main` before publishing. GitHub Pages updates after the push.

The panel is local, not a hosted multi-user CMS. For the Node-hosted site, deploy updates from the repository as configured by the hosting provider.

## Handover contents

Source files and supplied image assets are included. The package excludes Git history, local databases and browser drafts. Transfer any existing enquiry records separately using the firm's approved process if needed. The developer should clone the repository to retain its Git history.
