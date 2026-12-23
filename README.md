# Amit Ekwal & Associates website

## Enquiry backend

Requires Node.js 22.13 or newer with the built-in SQLite module.

Start the website and enquiry service from the project folder:

~~~powershell
node server.js
~~~

Open http://localhost:3000. Submissions are saved to `data/enquiries.sqlite`.
To view saved enquiries on the server, run:

~~~powershell
node list-enquiries.js
~~~

Set `PORT` to change the listening port and `ENQUIRY_DB` to use a different database file.
Keep the database on persistent storage and back it up according to the firm's retention policy. Database files are excluded from Git.

GitHub Pages serves static files and cannot run this backend. For public enquiries, deploy the Node server and site together on a hosting service with persistent disk storage, then share that service's URL. Run the listing command on that server to view enquiries. The GitHub Pages URL alone cannot receive submissions.

The backend currently saves enquiries to SQLite. It does not send email notifications or provide a browser-based admin dashboard.

Responsive, dependency-free static website built from the supplied brief.

## Preview

Open `index.html` directly, or serve the folder locally:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before launch

- Confirm the specific services the firm offers.
- Add verified office, phone, email and business-hour details.
- Connect the enquiry form to an approved backend or contact service.
- Have the firm review the privacy notice and website terms for its production setup.
- Self-host the Google Fonts files if a fully self-hosted asset setup is preferred.

## Publishing News & Events

### Local news admin panel

From the project folder run:

~~~powershell
node news-admin-server.js
~~~

Open http://127.0.0.1:3001. Use **Add update** to enter a title, date, category, source link and text. **Save draft** stores the draft in that browser. **Publish to website** commits and pushes the entire displayed news list to the repository, then GitHub Pages rebuilds the site.

The panel requires Git and an authenticated GitHub connection on this PC. Keep the terminal running while using it. It runs locally, and is not a hosted admin dashboard. If publishing fails after a local commit, check the repository and push that commit before trying again. The panel requires the local main branch to match origin/main before publishing.

### Editing the file directly

1. Open [news.md on GitHub](https://github.com/harsh9661/amit-ekwal-associates-website/blob/main/news.md).
2. Click the pencil icon to edit.
3. Paste each update using the format below, keeping a blank line between the metadata and the article text.
4. Click **Commit changes** to publish to the main branch. GitHub Pages will rebuild the site.

Example format (replace the example text with your verified update):

~~~text
## Your update title
Date: 2026-12-22
Category: GST
Source: https://www.gst.gov.in/

Paste your update here. You can include multiple paragraphs separated by blank lines.

## Next update title
Date: 2026-12-23
Category: Income Tax

Paste the next update here.
~~~

The newest entry should be placed first. Source is optional. Only publish information you have reviewed. For local previews, use the HTTP server described above because the news feed is loaded from news.md.
