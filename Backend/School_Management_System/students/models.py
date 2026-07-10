from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class Student(models.Model):
    GENDER_CHOICES = (('Male', 'Male'), ('Female', 'Female'))
    user = models.OneToOneField(
        User, 
        on_delete=models.CASCADE, 
        null=True, 
        blank=True, 
        related_name='student_profile'
    )
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    age = models.PositiveIntegerField()
    class_name = models.CharField(max_length=50)
    admission_number = models.CharField(max_length=30, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"