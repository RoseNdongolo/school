from rest_framework import serializers
from .models import Result

class ResultSerializer(serializers.ModelSerializer):
    student_name = serializers.StringRelatedField(source='student')
    subject_name = serializers.StringRelatedField(source='subject')

    class Meta:
        model = Result
        fields = ['id', 'student', 'student_name', 'subject', 'subject_name', 'marks', 'grade']
        read_only_fields = ['student_name', 'subject_name', 'grade']  # grade is auto-calculated