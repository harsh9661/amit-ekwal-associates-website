from django.db import models
from django.utils import timezone


class NewsItem(models.Model):
    title = models.CharField(max_length=180)
    date = models.DateField(default=timezone.localdate)
    category = models.CharField(max_length=80, blank=True)
    source = models.URLField(max_length=500, blank=True)
    body = models.TextField()
    published = models.BooleanField(default=False)

    class Meta:
        ordering = ["-date", "-id"]
        verbose_name_plural = "News and events"

    def __str__(self):
        return self.title


class Enquiry(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    name = models.CharField(max_length=120)
    email = models.EmailField()
    interest = models.CharField(max_length=160, blank=True)
    message = models.TextField()

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "Enquiries"

    def __str__(self):
        return self.name

# Create your models here.
