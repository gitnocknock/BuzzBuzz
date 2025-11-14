from rest_framework import generics
from rest_framework import filters
from .models import Event, Club
from .serializers import EventSerializer, ClubSerializer

class EventListView(generics.ListAPIView):
    queryset = Event.objects.all()
    serializer_class = EventSerializer

class ClubListView(generics.ListAPIView):
    queryset = Club.objects.all()
    serializer_class = ClubSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['club_name', 'description']  