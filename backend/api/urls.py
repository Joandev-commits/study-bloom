
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    SubjectViewSet,
    AssignmentViewSet,
    StudySessionViewSet,
    StudyMaterialViewSet,
    ChatMessageViewSet,
    AIChatView,
)

router = DefaultRouter()
router.register('subjects', SubjectViewSet)
router.register('assignments', AssignmentViewSet)
router.register('study-sessions', StudySessionViewSet)
router.register('materials', StudyMaterialViewSet)
router.register('messages', ChatMessageViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('ai-chat/', AIChatView.as_view(), name='ai-chat'),
]
