from django.contrib import admin
from .models import NewsItem, Enquiry


@admin.register(NewsItem)
class NewsItemAdmin(admin.ModelAdmin):
    list_display = ("title", "date", "category", "published")
    list_filter = ("published", "category")
    search_fields = ("title", "body")
    list_editable = ("published",)


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "interest", "created_at")
    search_fields = ("name", "email", "message")
    readonly_fields = ("created_at", "name", "email", "interest", "message")

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False


admin.site.site_header = "Amit Ekwal & Associates — Management"
admin.site.site_title = "Amit Ekwal Admin"
admin.site.index_title = "Website management"

# Register your models here.
