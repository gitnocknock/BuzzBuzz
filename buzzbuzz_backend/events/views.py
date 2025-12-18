from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import filters
from .models import Event, Club
from .serializers import EventSerializer, ClubSerializer

class EventListView(generics.ListAPIView):
    queryset = Event.objects.select_related('club').all()
    serializer_class = EventSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['event_name', 'desc', 'club__club_name']

class ClubListView(generics.ListAPIView):
    queryset = Club.objects.all()
    serializer_class = ClubSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['club_name', 'about']

class EventCreateView(generics.CreateAPIView):
    queryset = Event.objects.all()
    serializer_class = EventSerializer

class ClubCreateView(generics.CreateAPIView):
    queryset = Club.objects.all()
    serializer_class = ClubSerializer