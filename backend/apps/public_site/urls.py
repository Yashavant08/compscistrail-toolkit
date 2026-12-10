from django.urls import path
from .views import home_overview

urlpatterns = [
    path("home/", home_overview, name="public_home_overview"),
]