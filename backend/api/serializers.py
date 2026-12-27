
from django.contrib.auth.models import User
from rest_framework import serializers

from .models import (
    Subject,
    Assignment,
    StudySession,
    StudyMaterial,
    ChatMessage,
)


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password']

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = '__all__'
        read_only_fields = ['user']


class AssignmentSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(
        source='subject.name',
        read_only=True
    )

    class Meta:
        model = Assignment
        fields = '__all__'
        read_only_fields = ['user']

    def validate_subject(self, subject):
        request = self.context.get('request')
        if request and subject.user_id != request.user.id:
            raise serializers.ValidationError(
                "You cannot use another user's subject."
            )
        return subject


class StudySessionSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(
        source='subject.name',
        read_only=True
    )

    class Meta:
        model = StudySession
        fields = '__all__'
        read_only_fields = ['user']

    def validate_subject(self, subject):
        request = self.context.get('request')
        if request and subject.user_id != request.user.id:
            raise serializers.ValidationError(
                "You cannot use another user's subject."
            )
        return subject


class StudyMaterialSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudyMaterial
        fields = '__all__'
        read_only_fields = ['user']


class ChatMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatMessage
        fields = '__all__'
        read_only_fields = ['user']
