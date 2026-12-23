from django.test import TestCase
from .models import Enquiry, NewsItem


class PortalTests(TestCase):
    def test_homepage_and_assets(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "csrfmiddlewaretoken")
        self.assertEqual(self.client.get("/styles.css").status_code, 200)
        self.assertEqual(self.client.get("/ticker.js").status_code, 200)
        self.assertEqual(self.client.get("/assets/amit-ekwal-gold-mark.webp").status_code, 200)

    def test_enquiry_is_saved(self):
        response = self.client.post("/api/enquiries", {
            "name": "Test Visitor",
            "email": "visitor@example.com",
            "interest": "Taxation",
            "message": "Test enquiry",
        })
        self.assertEqual(response.status_code, 201)
        self.assertEqual(Enquiry.objects.get().email, "visitor@example.com")

    def test_incomplete_enquiry_is_not_saved(self):
        response = self.client.post("/api/enquiries", {"name": "Test"})
        self.assertEqual(response.status_code, 400)
        self.assertEqual(Enquiry.objects.count(), 0)

    def test_published_news_appears_in_feed(self):
        NewsItem.objects.create(title="Published update", body="Published text", published=True)
        NewsItem.objects.create(title="Draft update", body="Draft text", published=False)
        response = self.client.get("/news.md")
        self.assertContains(response, "Published update")
        self.assertNotContains(response, "Draft update")
