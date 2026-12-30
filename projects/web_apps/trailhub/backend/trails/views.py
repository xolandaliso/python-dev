from django.shortcuts import render
from django.utils import timezone
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Trail
from .serializers import TrailSerializer

@api_view(['GET'])
def trail_list(request):

    trails = Trail.objects.all()
    serializer = TrailSerializer(trails, many=True)
    
    return Response(serializer.data)


@api_view(["GET"])
def trail_detail(request, pk):
    trail = get_object_or_404(Trail, pk=pk)
    return Response(TrailSerializer(trail).data)
