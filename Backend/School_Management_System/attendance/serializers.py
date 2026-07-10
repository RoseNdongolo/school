from rest_framework import serializers
from .models import Attendance

class AttendanceSerializer(serializers.ModelSerializer):
    student_name = serializers.StringRelatedField(source='student')

    class Meta:
        model = Attendance
        fields = ['id', 'student', 'student_name', 'date', 'status']
        read_only_fields = ['student_name']