from django.db import models
from students.models import Student
from subjects.models import Subject

class Result(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    marks = models.IntegerField()
    grade = models.CharField(max_length=5)

    class Meta:
        unique_together = ('student', 'subject')  # one result per student per subject
        ordering = ['student__first_name', 'subject__subject_name']

    def save(self, *args, **kwargs):
        if self.marks >= 80:
            self.grade = "A"
        elif self.marks >= 60:
            self.grade = "B"
        elif self.marks >= 40:
            self.grade = "C"
        else:
            self.grade = "F"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.student} - {self.subject} - {self.marks}"