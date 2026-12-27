
import logging

from django.conf import settings
from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics
from rest_framework.permissions import AllowAny
from openai import OpenAI, OpenAIError
from rest_framework.permissions import IsAuthenticated

from .models import Subject, Assignment, StudySession, StudyMaterial, ChatMessage
from .serializers import (
    SubjectSerializer,
    AssignmentSerializer,
    StudySessionSerializer,
    StudyMaterialSerializer,
    ChatMessageSerializer,
    RegisterSerializer,
)

logger = logging.getLogger(__name__)

class SubjectViewSet(viewsets.ModelViewSet):
    serializer_class = SubjectSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Subject.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class AssignmentViewSet(viewsets.ModelViewSet):
    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Assignment.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class StudySessionViewSet(viewsets.ModelViewSet):
    serializer_class = StudySessionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return StudySession.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class StudyMaterialViewSet(viewsets.ModelViewSet):
    serializer_class = StudyMaterialSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return StudyMaterial.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ChatMessageViewSet(viewsets.ModelViewSet):
    serializer_class = ChatMessageSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ChatMessage.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class AIChatView(APIView):
    def post(self, request):
        user_message = request.data.get("message", "").strip()

        if not user_message:
            return Response(
                {"error": "Please enter a message."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not settings.OPENAI_API_KEY:
            return Response(
                {"error": "AI service is not configured."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        try:
            ChatMessage.objects.create(
                role="user",
                content=user_message,
            )

            history = list(
                ChatMessage.objects.order_by("-created_at")[:10]
            )
            history.reverse()

            conversation = [
                {
                    "role": "developer",
                    "content": (
                        "You are Study Bloom, a helpful academic tutor. "
                        "Explain concepts clearly and step by step. "
                        "Use simple language and practical examples. "
                        "Help students understand rather than just "
                        "giving them answers."
                    ),
                }
            ]

            conversation.extend([
                {
                    "role": message.role,
                    "content": message.content,
                }
                for message in history
            ])

            client = OpenAI(api_key=settings.OPENAI_API_KEY)

            response = client.responses.create(
                model=settings.OPENAI_MODEL,
                input=conversation,
            )

            assistant_message = response.output_text

            ChatMessage.objects.create(
                role="assistant",
                content=assistant_message,
            )

            return Response({
                "message": assistant_message,
            })

        except OpenAIError:
            logger.exception("OpenAI request failed")
            return Response(
                {"error": "The AI service could not respond. Please try again."},
                status=status.HTTP_502_BAD_GATEWAY,
            )
class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]