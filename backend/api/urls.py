
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    SubjectViewSet,
    AssignmentViewSet,
    StudySessionViewSet,
    StudyMaterialViewSet,
    ChatMessageViewSet,
    AIChatView,
    RegisterView,
)

router = DefaultRouter()
router.register('subjects', SubjectViewSet, basename='subject')
router.register('assignments', AssignmentViewSet, basename='assignment')
router.register('study-sessions', StudySessionViewSet, basename='studysession')
router.register('materials', StudyMaterialViewSet, basename='studymaterial')
router.register('messages', ChatMessageViewSet, basename='chatmessage')

urlpatterns = [
    path('', include(router.urls)),
    path('ai-chat/', AIChatView.as_view(), name='ai-chat'),
    path('register/', RegisterView.as_view(), name='register'),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
