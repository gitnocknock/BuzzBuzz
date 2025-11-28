from django.db import models


class Club(models.Model):
    club_name = models.CharField(max_length=500)
    description = models.CharField(max_length=500)
    contact_email = models.CharField(max_length=200)
    meeting_time = models.CharField(max_length=500)
    # add join link l8r

    def __str__(self):
        return self.club_name

class Event(models.Model):
    event_name = models.CharField(max_length=1000)
    date = models.DateField()
    time = models.TimeField()
    desc = models.TextField(blank=True)
    lat = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    lng = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    club = models.ForeignKey(Club, on_delete=models.CASCADE)
    pin = models.FileField(upload_to='event_pins/', null=True, blank=True)
    rsvp = models.URLField(max_length=450)

    def __str__(self):
        return self.event_name


