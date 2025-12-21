from django.db import models


class Club(models.Model):
    club_name = models.CharField(max_length=200)
    about = models.TextField(blank=True, null=True) 
    contact_email = models.EmailField(max_length=200, blank=True, null=True) 
    meeting_time = models.CharField(max_length=200, blank=True, null=True)  
    dues = models.CharField(max_length=100, blank=True, null=True)  
    time_commitment = models.CharField(max_length=500, blank=True, null=True)  
    url = models.URLField(max_length=500, blank=True, null=True) 
    category = models.JSONField(default=list, blank=True, null=True)
    
    class Meta:
        ordering = ['club_name'] 
        verbose_name = 'Club'
        verbose_name_plural = 'Clubs'

    def __str__(self):
        return self.club_name


class Event(models.Model):
    event_name = models.CharField(max_length=300) 
    desc = models.TextField(blank=True, null=True)  
    
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    time_start = models.CharField(max_length=500 ,null=True, blank=True)
    time_end = models.CharField(max_length=500 ,null=True, blank=True)
    
    lat = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    lng = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    event_location = models.CharField(max_length=500, null=True, blank=True)

    event_category = models.JSONField(default=list, blank=True, null=True)

    startDateTime = models.CharField(max_length=500 ,null=True, blank=True)
    endDateTime = models.CharField(max_length=500 ,null=True, blank=True)
    
    club = models.ForeignKey(
        Club, 
        on_delete=models.CASCADE, 
        related_name='events'  
    )
    
    rsvp = models.URLField(max_length=500, blank=True, null=True)  
    
    pin = models.FileField(upload_to='event_pins/', null=True, blank=True)

    class Meta:
        ordering = ['-start_date', '-time_start'] 
        verbose_name = 'Event'
        verbose_name_plural = 'Events'

    def __str__(self):
        return f"{self.event_name} - {self.start_date or 'TBD'}"