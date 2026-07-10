from rest_framework import serializers
from .models import Payment

class PaymentSerializer(serializers.ModelSerializer):
    student_name = serializers.StringRelatedField(source='student')
    student_admission = serializers.CharField(source='student.admission_number')

    class Meta:
        model = Payment
        fields = ['id', 'student', 'student_name', 'student_admission', 'amount', 'payment_date', 'reference']
        read_only_fields = ['student_name', 'student_admission']