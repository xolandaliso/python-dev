from rest_framework import serializers
from .models import Event, Distance

class DistanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Distance
        fields = ['id', 'name', 'distance_km']

class EventSerializer(serializers.ModelSerializer):
    distances = DistanceSerializer(many=True, read_only=True)
    surface_display = serializers.CharField(source='get_surface_display', read_only=True)

    class Meta:
        model = Event 
        fields = [
            'id',
            'name',
            'date',
            'location',
            'entry_url',
            'surface',
            'surface_display',
            'distances',
            'image'
        ]