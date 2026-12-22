from django.contrib import admin

from .models import Event, Distance

class DistanceInline(admin.TabularInline):
    model = Distance
    extra = 1

@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    inlines = [DistanceInline]
    list_display = ["name", "date", "location"]
    list_filter = ["date", "location"]
    search_fields = ["name", "location"]