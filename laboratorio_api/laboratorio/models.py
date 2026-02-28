from django.db import models

class LabTest(models.Model):
    test_name = models.CharField(max_length=150, unique=True)
    sample_type = models.CharField(max_length=60)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return self.test_name

class Status(models.TextChoices):
        CREATED = "Created", "created"
        PROCESSING = "Processing", "processing"
        COMPLETED = "Completed", "completed"
        CANCELLED = "Cancelled", "cancelled"

class LabOrder(models.Model):
    test = models.ForeignKey(LabTest, on_delete=models.PROTECT, related_name="laboratorio")
    patient_name = models.CharField(max_length=120)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.CREATED)
    result_summary = models.CharField(max_length=300, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.id} - {self.patient_name} ({self.status})"