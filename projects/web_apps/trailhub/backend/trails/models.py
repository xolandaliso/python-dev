from django.db import models

class Trail(models.Model):
    class DifficultyLevel(models.TextChoices):
        EASY = "easy", "Easy"
        MODERATE = "moderate", "Moderate"
        HARD = "hard", "Hard"
    
    name = models.CharField(max_length=255)
    area = models.CharField(max_length=255)
    difficulty = models.CharField(max_length=10, choices=DifficultyLevel.choices)
    distance_km = models.DecimalField(max_digits=5, decimal_places=2)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="trails/", blank=True)
    gpx_file = models.FileField(upload_to="trails/gpx/", blank=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name
    
    