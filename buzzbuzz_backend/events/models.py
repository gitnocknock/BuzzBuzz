from django.db import models

# Create your models here.


class Club(models.Model):
    club_name = models.CharField(max_length=1000)

    def __str__(self):
        return self.club_name

class Events(models.Model):
    event_name = models.CharField(max_length=1000)
    date = models.DateField()
    time = models.TimeField()
    desc = models.TextField(blank=True)
    club = models.ForeignKey(Club, on_delete=models.CASCADE)

    def __str__(self):
        return self.event_name


