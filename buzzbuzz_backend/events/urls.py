from django.urls import path
from .views import EventListView, ClubListView

urlpatterns = [
    path('', EventListView.as_view(), name='event-list'),
    path('clubs/', ClubListView.as_view(), name='club-list')  
]

