#!/bin/bash

cat > accounts/serializers.py << 'EOF'
from django.contrib.auth.models import User
from rest_framework import serializers

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["id","username","email","password"]

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"]
        )
        return user
EOF

cat > accounts/permissions.py << 'EOF'
from rest_framework.permissions import BasePermission

class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_staff
EOF

cat > students/models.py << 'EOF'
from django.db import models

class Student(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    gender = models.CharField(max_length=20)
    age = models.IntegerField()
    class_name = models.CharField(max_length=100)
    admission_number = models.CharField(max_length=100)

    def __str__(self):
        return self.first_name
EOF

cat > teachers/models.py << 'EOF'
from django.db import models

class Teacher(models.Model):
    full_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    qualification = models.CharField(max_length=200)
EOF

cat > subjects/models.py << 'EOF'
from django.db import models
from teachers.models import Teacher

class Subject(models.Model):
    subject_name = models.CharField(max_length=100)
    teacher = models.ForeignKey(Teacher,on_delete=models.CASCADE)
EOF

cat > attendance/models.py << 'EOF'
from django.db import models
from students.models import Student

class Attendance(models.Model):
    student = models.ForeignKey(Student,on_delete=models.CASCADE)
    date = models.DateField()
    status = models.CharField(max_length=20)
EOF

cat > results/models.py << 'EOF'
from django.db import models
from students.models import Student
from subjects.models import Subject

class Result(models.Model):
    student = models.ForeignKey(Student,on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject,on_delete=models.CASCADE)
    marks = models.IntegerField()
    grade = models.CharField(max_length=5)
EOF

cat > payments/models.py << 'EOF'
from django.db import models
from students.models import Student

class Payment(models.Model):
    student = models.ForeignKey(Student,on_delete=models.CASCADE)
    amount = models.DecimalField(max_digits=10,decimal_places=2)
    payment_date = models.DateField()
EOF
