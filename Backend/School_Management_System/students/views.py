from rest_framework import viewsets, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Student
from .serializers import StudentSerializer

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if hasattr(user, 'role') and user.role == 'student':
            return Student.objects.filter(user=user)
        return super().get_queryset()

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def current_student_view(request):
    """Return the profile of the currently logged‑in student."""
    try:
        student = request.user.student_profile
        serializer = StudentSerializer(student)
        return Response(serializer.data)
    except Student.DoesNotExist:
        return Response(
            {"detail": "No student profile found for this user."},
            status=status.HTTP_404_NOT_FOUND
        )
    except AttributeError:
        return Response(
            {"detail": "Student profile not linked to this user."},
            status=status.HTTP_404_NOT_FOUND
        )