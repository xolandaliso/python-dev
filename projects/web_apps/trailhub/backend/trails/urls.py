from django.urls import path
from . import views

urlpatterns = [
    path("trails/", views.trail_list, name="trail-list"),
    path("trails/<int:pk>/", views.trail_detail, name="trail-detail"),
]
