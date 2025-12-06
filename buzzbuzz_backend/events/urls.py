from django.urls import path
from .views import EventListView, ClubListView, EventCreateView

urlpatterns = [
    path('', EventListView.as_view(), name='event-list'),
    path('clubs/', ClubListView.as_view(), name='club-list'),
    path('create/', EventCreateView.as_view(), name='event-create')  
]

