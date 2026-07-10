from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from .models import User
from .serializers import RegisterSerializer, UserSerializer
from students.models import Student
from students.serializers import StudentSerializer

# Keep your existing RegisterView and UserDetailView
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = RegisterSerializer

class UserDetailView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)

# ---------- NEW: /students/me/ endpoint ----------
@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def current_student_view(request):
    """Return the student profile of the logged‑in user."""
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