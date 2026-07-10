from rest_framework.permissions import BasePermission

class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_staff


class IsTeacher(BasePermission):
    def has_permission(self, request, view):
        return request.user.groups.filter(name="Teacher").exists()


class IsStudent(BasePermission):
    def has_permission(self, request, view):
        return request.user.groups.filter(name="Student").exists()