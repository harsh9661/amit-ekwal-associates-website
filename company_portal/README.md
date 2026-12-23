# Company portal

This is the hosted version of the website. It serves the existing frontend, saves enquiries in the portal database and provides a browser-based company admin.

## Local setup

From this folder, install `requirements.txt`, then run:

~~~powershell
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py createsuperuser
python serve.py
~~~

Open http://localhost:8000 for the website and http://localhost:8000/admin/ for the admin panel. In the admin, use **News and events** to create updates. Select **Published** to show an update on the website and ticker. **Enquiries** lists submissions.

## Hosting handoff

Deploy the complete repository with this folder as the application directory. Install the dependencies, run migrations and collect static files, then start `python serve.py`. Create the company administrator with `python manage.py createsuperuser` on the host.

Use persistent storage for the database and set `PORTAL_DB` to its file path. The host supplies `PORT`. Set `DJANGO_HOSTS` to the website hostname and `DJANGO_SECRET_KEY` to a persistent application key in the hosting environment. The company should own the hosting account and administrator account.

The old Node server and local GitHub news editor remain in the repository for the static-site workflow. The hosted portal uses its own database and admin; edits there do not require GitHub. Existing local SQLite enquiries and news are not automatically imported. Transfer any records the firm needs separately before launch.
