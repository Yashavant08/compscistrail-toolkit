from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/public/", include("backend.apps.public_site.urls")),
    path("api/curriculum/", include("backend.apps.curriculum.urls")),
]