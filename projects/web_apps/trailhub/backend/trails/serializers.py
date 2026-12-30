from rest_framework import serializers
from .models import Trail

class TrailSerializer(serializers.ModelSerializer):

    difficulty_display = serializers.CharField(source="get_difficulty_display", read_only=True)

    class Meta:
        model = Trail
        fields = ['id', 'name', 'area', 'difficulty',
            'difficulty_display', 'distance_km', 'description', 'image', 'gpx_file']