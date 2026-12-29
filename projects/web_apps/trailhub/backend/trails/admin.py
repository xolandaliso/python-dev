from django.contrib import admin
from .models import Trail

@admin.register(Trail)
class TrailAdmin(admin.ModelAdmin):
    list_display = ("name", "area", "difficulty", "distance_km")
    search_fields = ("name", "area")
    list_filter = ("difficulty",)