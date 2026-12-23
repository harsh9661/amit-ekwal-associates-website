import re
from pathlib import Path

from django import forms
from django.http import FileResponse, Http404, HttpResponse, JsonResponse
from django.template import engines
from django.views.decorators.http import require_POST

from .models import Enquiry, NewsItem

SITE_ROOT = Path(__file__).resolve().parents[2]
SITE_FILES = {"privacy.html", "terms.html", "styles.css", "script.js", "news.js", "ticker.js"}


def homepage(request):
    html = (SITE_ROOT / "index.html").read_text(encoding="utf-8-sig")
    token = engines["django"].from_string("{% csrf_token %}").render({}, request)
    html = re.sub(r'(<form\b[^>]*\bid="contact-form"[^>]*>)', lambda m: m[1] + token, html, count=1)
    return HttpResponse(html)


def site_file(request, filename):
    if filename not in SITE_FILES:
        raise Http404
    return FileResponse((SITE_ROOT / filename).open("rb"))


def asset(request, filename):
    folder = SITE_ROOT / "assets"
    if filename not in {p.name for p in folder.iterdir() if p.is_file()}:
        raise Http404
    return FileResponse((folder / filename).open("rb"))


def news_feed(request):
    blocks = []
    for item in NewsItem.objects.filter(published=True):
        title = " ".join(item.title.splitlines())
        lines = ["## " + title, "Date: " + item.date.isoformat()]
        if item.category:
            lines.append("Category: " + " ".join(item.category.splitlines()))
        if item.source:
            lines.append("Source: " + item.source)
        body = re.sub(r"(?m)^##\s+", "", item.body)
        blocks.append("\n".join(lines) + "\n\n" + body)
    return HttpResponse("# News & Events\n\n" + "\n\n".join(blocks), content_type="text/plain; charset=utf-8")


class EnquiryForm(forms.ModelForm):
    message = forms.CharField(max_length=5000, strip=True)

    class Meta:
        model = Enquiry
        fields = ("name", "email", "interest", "message")


@require_POST
def submit_enquiry(request):
    form = EnquiryForm(request.POST)
    if not form.is_valid():
        return JsonResponse({"error": "Please check your enquiry details."}, status=400)
    form.save()
    return JsonResponse({"received": True}, status=201)
