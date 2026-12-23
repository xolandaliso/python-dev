from django.shortcuts import render
from django.utils import timezone
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Event
from .serializers import EventSerializer

@api_view(['GET'])
def event_list(request):

    events = (
        Event.objects.filter(date__gte = timezone.now())
        .prefetch_related('distances')
        .order_by('date', 'name')
    )

    serializer = EventSerializer(events, many=True)
    return Response(serializer.data)
