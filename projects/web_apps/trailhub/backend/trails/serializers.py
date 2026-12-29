from rest_framework import serializers
from .models import Trail

class TrailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Trail
        fields = ['id', 'name', 'area', 'difficulty', 'difficulty_display', 'distance_km', 'description', 'image']