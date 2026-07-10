from django.db import models
from teachers.models import Teacher

class Subject(models.Model):
    subject_name = models.CharField(max_length=100)
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)

    class Meta:
        ordering = ['subject_name']

    def __str__(self):
        return self.subject_name