from django.contrib import admin
from django.urls import include, path

admin.site.site_header = "Achieve Japan"
admin.site.site_title = "Achieve Japan Admin"
admin.site.index_title = "Contact submissions"

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("contacts.urls")),
]
