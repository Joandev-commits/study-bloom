from django.contrib import admin
from .models import Subject, Assignment, StudySession, StudyMaterial, ChatMessage

admin.site.register(Subject)
admin.site.register(Assignment)
admin.site.register(StudySession)
admin.site.register(StudyMaterial)
admin.site.register(ChatMessage)