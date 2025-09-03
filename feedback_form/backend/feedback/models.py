from django.db import models

class Feedback(models.Model):
    visit_frequency = models.CharField(max_length=50)
    food_quality = models.IntegerField()
    service_quality = models.IntegerField()
    overall_experience = models.IntegerField()
    recommend = models.BooleanField()
    suggestions = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Feedback {self.id} - {self.overall_experience} Stars"
