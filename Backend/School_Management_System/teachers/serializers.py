from rest_framework import serializers
from .models import Teacher

class TeacherSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = Teacher
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']

    def get_full_name(self, obj):
        return obj.full_name