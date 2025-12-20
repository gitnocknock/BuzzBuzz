from rest_framework import serializers
from .models import Event, Club

class EventSerializer(serializers.ModelSerializer):
    club = serializers.CharField(write_only=True)  
    club_name = serializers.CharField(source='club.club_name', read_only=True)  
    
    class Meta:
        model = Event
        fields = '__all__'  
    
    def create(self, validated_data):
        club_name = validated_data.pop('club')
        
        club, created = Club.objects.get_or_create(
            club_name=club_name,  
            defaults={
                'about': '',  
                'contact_email': '',
                'meeting_time': '',
                'dues': '', 
                'time_commitment': '', 
                'url': '',
                'category': [],   
            }
        )
        
        return Event.objects.create(club=club, **validated_data) 
 
class ClubSerializer(serializers.ModelSerializer):
    category = serializers.JSONField(required=False, default=list)
    class Meta:
        model = Club
        fields = '__all__'