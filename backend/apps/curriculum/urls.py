from django.urls import path
from .views import curriculum_list

urlpatterns = [
    path("modules/", curriculum_list, name="curriculum_modules"),
]