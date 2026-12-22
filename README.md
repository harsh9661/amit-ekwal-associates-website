# Amit Ekwal & Associates website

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
