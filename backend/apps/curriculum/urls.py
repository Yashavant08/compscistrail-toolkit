from django.urls import path
from .views import curriculum_overview, curriculum_list

urlpatterns = [
    path("overview/", curriculum_overview, name="curriculum_overview"),
    path("modules/", curriculum_list, name="curriculum_modules"),
    path("courses/", curriculum_list, name="curriculum_courses"),
]