from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from students.models import Student
from teachers.models import Teacher
from attendance.models import Attendance
from results.models import Result
from payments.models import Payment
from subjects.models import Subject
from django.db.models import Count, Sum, Avg
from datetime import datetime

class ReportDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Get summary statistics for dashboard"""
        data = {
            'students': Student.objects.count(),
            'teachers': Teacher.objects.count(),
            'attendance': Attendance.objects.count(),
            'payments': Payment.objects.count(),
            'results': Result.objects.count(),
            'subjects': Subject.objects.count(),
            'total_payments': Payment.objects.aggregate(Sum('amount'))['amount__sum'] or 0,
            'present_count': Attendance.objects.filter(status='Present').count(),
            'absent_count': Attendance.objects.filter(status='Absent').count(),
        }
        return Response(data)


class StudentReportView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Generate student report with all details"""
        students = Student.objects.all().order_by('first_name')
        data = []
        for student in students:
            data.append({
                'id': student.id,
                'full_name': f"{student.first_name} {student.last_name}",
                'gender': student.gender,
                'age': student.age,
                'class_name': student.class_name,
                'admission_number': student.admission_number,
                'created_at': student.created_at.strftime('%Y-%m-%d'),
            })
        return Response({
            'title': 'Student Report',
            'generated_on': datetime.now().strftime('%Y-%m-%d %H:%M'),
            'total': len(data),
            'data': data
        })


class TeacherReportView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Generate teacher report with all details"""
        teachers = Teacher.objects.all().order_by('first_name')
        data = []
        for teacher in teachers:
            data.append({
                'id': teacher.id,
                'full_name': f"{teacher.first_name} {teacher.last_name}",
                'gender': teacher.gender,
                'email': teacher.email,
                'phone': teacher.phone,
                'qualification': teacher.get_qualification_display(),
                'qualification_details': teacher.qualification_details,
                'years_of_experience': teacher.years_of_experience,
                'specialization': teacher.specialization,
                'hired_date': teacher.hired_date.strftime('%Y-%m-%d'),
            })
        return Response({
            'title': 'Teacher Report',
            'generated_on': datetime.now().strftime('%Y-%m-%d %H:%M'),
            'total': len(data),
            'data': data
        })


class AttendanceReportView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Generate attendance report with filters"""
        student_id = request.query_params.get('student')
        date_from = request.query_params.get('date_from')
        date_to = request.query_params.get('date_to')
        
        queryset = Attendance.objects.all().select_related('student')
        
        if student_id:
            queryset = queryset.filter(student_id=student_id)
        if date_from:
            queryset = queryset.filter(date__gte=date_from)
        if date_to:
            queryset = queryset.filter(date__lte=date_to)
        
        data = []
        for record in queryset.order_by('-date'):
            data.append({
                'student': record.student.__str__(),
                'date': record.date.strftime('%Y-%m-%d'),
                'status': record.status,
                'status_color': 'green' if record.status == 'Present' else 'red',
            })
        
        present = sum(1 for r in data if r['status'] == 'Present')
        absent = sum(1 for r in data if r['status'] == 'Absent')
        
        return Response({
            'title': 'Attendance Report',
            'generated_on': datetime.now().strftime('%Y-%m-%d %H:%M'),
            'total': len(data),
            'present': present,
            'absent': absent,
            'data': data
        })


class ResultReportView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Generate result report with filters"""
        student_id = request.query_params.get('student')
        subject_id = request.query_params.get('subject')
        
        queryset = Result.objects.all().select_related('student', 'subject')
        
        if student_id:
            queryset = queryset.filter(student_id=student_id)
        if subject_id:
            queryset = queryset.filter(subject_id=subject_id)
        
        data = []
        for record in queryset.order_by('student__first_name', 'subject__subject_name'):
            data.append({
                'student': record.student.__str__(),
                'subject': record.subject.__str__(),
                'marks': record.marks,
                'grade': record.grade,
                'grade_color': '#27ae60' if record.grade == 'A' else '#2980b9' if record.grade == 'B' else '#f39c12' if record.grade == 'C' else '#e74c3c',
            })
        
        # Calculate averages
        avg_marks = Result.objects.aggregate(Avg('marks'))['marks__avg'] or 0
        
        return Response({
            'title': 'Result Report',
            'generated_on': datetime.now().strftime('%Y-%m-%d %H:%M'),
            'total': len(data),
            'average_marks': round(avg_marks, 2),
            'data': data
        })


class PaymentReportView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Generate payment report with filters"""
        student_id = request.query_params.get('student')
        date_from = request.query_params.get('date_from')
        date_to = request.query_params.get('date_to')
        
        queryset = Payment.objects.all().select_related('student')
        
        if student_id:
            queryset = queryset.filter(student_id=student_id)
        if date_from:
            queryset = queryset.filter(payment_date__gte=date_from)
        if date_to:
            queryset = queryset.filter(payment_date__lte=date_to)
        
        data = []
        total_amount = 0
        for record in queryset.order_by('-payment_date'):
            data.append({
                'student': record.student.__str__(),
                'admission': record.student.admission_number,
                'amount': float(record.amount),
                'payment_date': record.payment_date.strftime('%Y-%m-%d'),
                'reference': record.reference,
            })
            total_amount += float(record.amount)
        
        return Response({
            'title': 'Payment Report',
            'generated_on': datetime.now().strftime('%Y-%m-%d %H:%M'),
            'total': len(data),
            'total_amount': total_amount,
            'data': data
        })