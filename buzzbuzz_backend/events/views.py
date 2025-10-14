from django.shortcuts import render
from django.views.generic.list import ListView
from .models import Events

class EventListView(ListView):
    model = Events
    
