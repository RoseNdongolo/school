from django.db import models
from django.core.validators import MinLengthValidator, RegexValidator

class Teacher(models.Model):
    QUALIFICATION_CHOICES = (
        ('certificate', 'Certificate'),
        ('diploma', 'Diploma'),
        ('bachelors', "Bachelor's Degree"),
        ('masters', "Master's Degree"),
        ('phd', 'PhD/Doctorate'),
        ('other', 'Other'),
    )

    GENDER_CHOICES = (
        ('male', 'Male'),
        ('female', 'Female'),
        ('other', 'Other'),
    )

    # Personal Information
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES, default='male')
    date_of_birth = models.DateField(null=True, blank=True)
    
    # Contact Information
    email = models.EmailField(unique=True)
    phone = models.CharField(
        max_length=20,
        validators=[RegexValidator(r'^\+?1?\d{9,15}$', 'Enter a valid phone number.')]
    )
    address = models.TextField(blank=True, null=True)
    
    # Professional Information
    qualification = models.CharField(
        max_length=50, 
        choices=QUALIFICATION_CHOICES,
        default='bachelors'
    )
    qualification_details = models.CharField(max_length=200, blank=True, help_text="e.g., B.Ed Mathematics, MSc Physics")
    years_of_experience = models.PositiveIntegerField(default=0)
    specialization = models.CharField(max_length=100, blank=True, help_text="e.g., Mathematics, Physics, English")
    
    # Employment Details
    employee_id = models.CharField(max_length=20, unique=True, blank=True, null=True)
    hired_date = models.DateField()
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['first_name', 'last_name']

    def __str__(self):
        return f"{self.first_name} {self.last_name}"

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"