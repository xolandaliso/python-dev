from django.shortcuts import render
from django.utils import timezone
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Trail
from .serializers import TrailSerializer

@api_view(['GET'])
def trail_list(request):

    trails = Trail.objects.all()
    serializer = TrailSerializer(trails, many=True)
    
    return Response(serializer.data)
