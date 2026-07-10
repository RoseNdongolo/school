from rest_framework import serializers
from .models import Student

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = ['id', 'user', 'first_name', 'last_name', 'gender', 'age', 'class_name', 'admission_number', 'created_at']
        read_only_fields = ['created_at']