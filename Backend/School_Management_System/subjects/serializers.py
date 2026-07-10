from rest_framework import serializers
from .models import Subject

class SubjectSerializer(serializers.ModelSerializer):
    teacher_name = serializers.StringRelatedField(source='teacher')

    class Meta:
        model = Subject
        fields = ['id', 'subject_name', 'teacher', 'teacher_name']
        read_only_fields = ['teacher_name']