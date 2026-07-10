from django.db import models
from students.models import Student

class Payment(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_date = models.DateField()
    reference = models.CharField(max_length=50, unique=True)  # optional uniqueness

    class Meta:
        ordering = ['-payment_date']

    def __str__(self):
        return f"{self.student} - {self.reference}"