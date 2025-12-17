from django.db import models


class Club(models.Model):
    club_name = models.CharField(max_length=500)
    about = models.CharField(max_length=500)
    contact_email = models.CharField(max_length=200)
    meeting_time = models.CharField(max_length=500)
    dues = models.CharField(max_length=500)
    time_com = models.CharField(max_length=500)

    def __str__(self):
        return self.club_name


class Event(models.Model):
    event_name = models.CharField(max_length=1000)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    time_start = models.TimeField(null=True, blank=True)
    time_end = models.TimeField(null=True, blank=True)
    desc = models.TextField(blank=True)
    lat = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    lng = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    club = models.ForeignKey(Club, on_delete=models.CASCADE)
    pin = models.FileField(upload_to='event_pins/', null=True, blank=True)
    rsvp = models.URLField(max_length=450, blank=True, default='')
    club_name = models.TextField(null=True, blank=True)

    def __str__(self):
        return self.event_name