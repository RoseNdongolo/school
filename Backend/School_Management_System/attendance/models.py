from django.db import models
from students.models import Student

class Attendance(models.Model):
    STATUS_CHOICES = (
        ("Present", "Present"),
        ("Absent", "Absent"),
    )

    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)

    class Meta:
        # Prevent duplicate attendance for same student on same day
        unique_together = ('student', 'date')
        # Default ordering: most recent first
        ordering = ['-date', 'student__first_name']

    def __str__(self):
        return f"{self.student} - {self.date} - {self.status}"