from django.db import models

class Event(models.Model):
    name = models.CharField(max_length=255)
    date = models.DateField()
    location = models.CharField(max_length=255)
    entry_url = models.URLField(blank=True)
    surface = models.CharField(max_length=5, choices=[("road", "Road"), ("trail", "Trail")], default="road")
    image = models.ImageField(upload_to="events/", blank=True)


    def __str__(self):
        return f"{self.name} - {self.date}"
    
class Distance(models.Model):
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='distances')
    name = models.CharField(max_length=255)
    distance_km = models.DecimalField(max_digits=5, decimal_places=2)

    class Meta:
        ordering = ['distance_km']
        constraints = [
            models.UniqueConstraint(fields=['event', 'distance_km'], name='unique_event_distance')
        ]

    def __str__(self):
        return f"{self.name} ({self.distance_km} km)"