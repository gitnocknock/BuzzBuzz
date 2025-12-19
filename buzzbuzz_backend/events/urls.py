from django.urls import path
from .views import EventListView, ClubListView, EventCreateView, ClubCreateView

urlpatterns = [
    path('events/', EventListView.as_view(), name='event-list'),
    path('events/create/', EventCreateView.as_view(), name='event-create'),
    path('clubs/', ClubListView.as_view(), name='club-list'),
    path('clubs/create/', ClubCreateView.as_view(), name='club-create'),
]