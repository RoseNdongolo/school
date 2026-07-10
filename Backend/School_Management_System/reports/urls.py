from django.urls import path
from .views import (
    ReportDashboardView,
    StudentReportView,
    TeacherReportView,
    AttendanceReportView,
    ResultReportView,
    PaymentReportView,
)

urlpatterns = [
    path('dashboard/', ReportDashboardView.as_view(), name='report-dashboard'),
    path('students/', StudentReportView.as_view(), name='student-report'),
    path('teachers/', TeacherReportView.as_view(), name='teacher-report'),
    path('attendance/', AttendanceReportView.as_view(), name='attendance-report'),
    path('results/', ResultReportView.as_view(), name='result-report'),
    path('payments/', PaymentReportView.as_view(), name='payment-report'),
]